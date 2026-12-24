use sea_orm::TransactionTrait;
use thiserror::Error;

use crate::{
    app::AppDeps,
    common::Patch,
    file::{AvatarError, UpdateAvatarInput, update_avatar},
    persona::{
        AVATAR_SCOPE,
        db::persona::{self, Persona},
        events::types::PersonaCreatedEvent,
    },
    platform::events::EventPublisher,
    platform::util,
};

#[derive(Debug, Clone, Error)]
pub enum CreatePersonaError {
    #[error("Invalid avatar: {0}")]
    InvalidAvatar(AvatarError),

    #[error("Internal error: {0}")]
    InternalError(String),
}

impl From<AvatarError> for CreatePersonaError {
    fn from(err: AvatarError) -> Self {
        match err {
            AvatarError::InternalError(message) => Self::InternalError(message),
            err => Self::InvalidAvatar(err),
        }
    }
}

#[derive(Debug, Clone)]
pub struct CreatePersonaInput {
    pub name: String,
    pub description: String,
    pub creator_uid: String,
    pub avatar_uid: Option<String>,
    pub exclude_participants: Vec<String>,
}

pub async fn create_persona(
    deps: &AppDeps,
    input: CreatePersonaInput,
) -> Result<Persona, CreatePersonaError> {
    let uid = util::uid_generator::generate_uid("persona");
    let transaction = deps
        .db
        .begin()
        .await
        .map_err(|err| CreatePersonaError::InternalError(err.to_string()))?;

    let avatar_uid = if let Some(file_uid) = input.avatar_uid {
        update_avatar(
            &transaction,
            UpdateAvatarInput {
                current_avatar_uid: None,
                avatar_uid: Patch::Value(file_uid),
                entity_uid: uid.clone(),
                actor_uid: input.creator_uid.clone(),
                scope_kind: AVATAR_SCOPE.to_string(),
            },
        )
        .await?
    } else {
        None
    };

    let persona = Persona {
        uid,
        creator_uid: input.creator_uid,
        name: input.name,
        description: input.description,
        avatar_uid,
    };

    let saved = persona::save_persona(&transaction, persona)
        .await
        .map_err(|err| CreatePersonaError::InternalError(err.to_string()))?;

    transaction
        .commit()
        .await
        .map_err(|err| CreatePersonaError::InternalError(err.to_string()))?;

    deps.event_bus
        .publish(PersonaCreatedEvent {
            persona: saved.clone(),
            exclude_participants: input.exclude_participants,
        })
        .await;

    Ok(saved)
}
