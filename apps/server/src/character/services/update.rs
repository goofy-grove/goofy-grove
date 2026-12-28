use sea_orm::TransactionTrait;
use thiserror::Error;

use crate::{
    app::AppDeps,
    character::{
        AVATAR_SCOPE,
        db::character::{self, Character},
        events::types::CharacterUpdatedEvent,
    },
    common::Patch,
    file::{AvatarError, UpdateAvatarInput, update_avatar},
    platform::events::EventPublisher,
};

#[derive(Debug, Clone, Error)]
pub enum UpdateCharacterError {
    #[error("Not found")]
    NotFound,

    #[error("Invalid avatar: {0}")]
    InvalidAvatar(AvatarError),

    #[error("Internal error: {0}")]
    InternalError(String),
}

impl From<AvatarError> for UpdateCharacterError {
    fn from(err: AvatarError) -> Self {
        match err {
            AvatarError::InternalError(message) => Self::InternalError(message),
            err => Self::InvalidAvatar(err),
        }
    }
}

#[derive(Debug, Clone)]
pub struct UpdateCharacterInput {
    pub character_uid: String,
    pub user_uid: String,
    pub avatar_uid: Patch<String>,
    pub name: Option<String>,
    pub description: Option<String>,
    pub exclude_participants: Vec<String>,
}

pub async fn update_character(
    deps: &AppDeps,
    input: UpdateCharacterInput,
) -> Result<Character, UpdateCharacterError> {
    let transaction = deps
        .db
        .begin()
        .await
        .map_err(|err| UpdateCharacterError::InternalError(err.to_string()))?;

    let character = character::load_character(&transaction, &input.character_uid)
        .await
        .map_err(|err| match err {
            character::LoadCharacterError::NotFound => UpdateCharacterError::NotFound,
            character::LoadCharacterError::InternalError(message) => {
                UpdateCharacterError::InternalError(message)
            }
        })?;

    if character.creator_uid != input.user_uid {
        return Err(UpdateCharacterError::NotFound);
    }

    let updated_avatar_uid = update_avatar(
        &transaction,
        UpdateAvatarInput {
            current_avatar_uid: character.avatar_uid.clone(),
            avatar_uid: input.avatar_uid,
            entity_uid: character.uid.clone(),
            actor_uid: input.user_uid.clone(),
            scope_kind: AVATAR_SCOPE.to_string(),
        },
    )
    .await?;

    let updated = Character {
        uid: character.uid,
        creator_uid: character.creator_uid,
        name: input.name.unwrap_or(character.name),
        description: input.description.unwrap_or(character.description),
        avatar_uid: updated_avatar_uid,
    };

    let saved = character::save_character(&transaction, updated)
        .await
        .map_err(|err| UpdateCharacterError::InternalError(err.to_string()))?;

    transaction
        .commit()
        .await
        .map_err(|err| UpdateCharacterError::InternalError(err.to_string()))?;

    deps.event_bus
        .publish(CharacterUpdatedEvent {
            character: saved.clone(),
            exclude_participants: input.exclude_participants,
        })
        .await;

    Ok(saved)
}
