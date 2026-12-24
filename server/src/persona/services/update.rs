use sea_orm::TransactionTrait;
use thiserror::Error;

use crate::{
    app::AppDeps,
    common::Patch,
    file::{AvatarError, UpdateAvatarInput, update_avatar},
    persona::{
        AVATAR_SCOPE,
        db::persona::{self, Persona},
        events::types::PersonaUpdatedEvent,
    },
    platform::events::EventPublisher,
};

#[derive(Debug, Clone, Error)]
pub enum UpdatePersonaError {
    #[error("Not found")]
    NotFound,

    #[error("Invalid avatar: {0}")]
    InvalidAvatar(AvatarError),

    #[error("Internal error: {0}")]
    InternalError(String),
}

impl From<AvatarError> for UpdatePersonaError {
    fn from(err: AvatarError) -> Self {
        match err {
            AvatarError::InternalError(message) => Self::InternalError(message),
            err => Self::InvalidAvatar(err),
        }
    }
}

#[derive(Debug, Clone)]
pub struct UpdatePersonaInput {
    pub persona_uid: String,
    pub user_uid: String,
    pub avatar_uid: Patch<String>,
    pub name: Option<String>,
    pub description: Option<String>,
    pub exclude_participants: Vec<String>,
}

pub async fn update_persona(
    deps: &AppDeps,
    input: UpdatePersonaInput,
) -> Result<Persona, UpdatePersonaError> {
    let transaction = deps
        .db
        .begin()
        .await
        .map_err(|err| UpdatePersonaError::InternalError(err.to_string()))?;

    let persona = persona::load_persona(&transaction, &input.persona_uid, &input.user_uid)
        .await
        .map_err(|err| match err {
            persona::LoadPersonaError::NotFound => UpdatePersonaError::NotFound,
            persona::LoadPersonaError::InternalError(message) => {
                UpdatePersonaError::InternalError(message)
            }
        })?;

    let updated_avatar_uid = update_avatar(
        &transaction,
        UpdateAvatarInput {
            current_avatar_uid: persona.avatar_uid.clone(),
            avatar_uid: input.avatar_uid,
            entity_uid: persona.uid.clone(),
            actor_uid: input.user_uid.clone(),
            scope_kind: AVATAR_SCOPE.to_string(),
        },
    )
    .await?;

    let updated = Persona {
        uid: persona.uid,
        creator_uid: persona.creator_uid,
        name: input.name.unwrap_or(persona.name),
        description: input.description.unwrap_or(persona.description),
        avatar_uid: updated_avatar_uid,
    };

    let saved = persona::save_persona(&transaction, updated)
        .await
        .map_err(|err| UpdatePersonaError::InternalError(err.to_string()))?;

    transaction
        .commit()
        .await
        .map_err(|err| UpdatePersonaError::InternalError(err.to_string()))?;

    deps.event_bus
        .publish(PersonaUpdatedEvent {
            persona: saved.clone(),
            exclude_participants: input.exclude_participants,
        })
        .await;

    Ok(saved)
}
