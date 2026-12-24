use sea_orm::TransactionTrait;
use thiserror::Error;

use crate::{
    app::AppDeps,
    character::{
        AVATAR_SCOPE,
        db::character::{self, Character},
        events::types::CharacterCreatedEvent,
    },
    common::Patch,
    file::{AvatarError, UpdateAvatarInput, update_avatar},
    platform::{events::EventPublisher, util},
};

#[derive(Debug, Clone, Error)]
pub enum CreateCharacterError {
    #[error("Invalid avatar: {0}")]
    InvalidAvatar(AvatarError),

    #[error("Internal error: {0}")]
    InternalError(String),
}

impl From<AvatarError> for CreateCharacterError {
    fn from(err: AvatarError) -> Self {
        match err {
            AvatarError::InternalError(message) => Self::InternalError(message),
            err => Self::InvalidAvatar(err),
        }
    }
}

#[derive(Debug, Clone)]
pub struct CreateCharacterInput {
    pub name: String,
    pub description: String,
    pub creator_uid: String,
    pub avatar_uid: Option<String>,
    pub exclude_participants: Vec<String>,
}

pub async fn create_character(
    deps: &AppDeps,
    input: CreateCharacterInput,
) -> Result<Character, CreateCharacterError> {
    let uid = util::uid_generator::generate_uid("character");
    let transaction = deps
        .db
        .begin()
        .await
        .map_err(|err| CreateCharacterError::InternalError(err.to_string()))?;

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

    let character = Character {
        uid,
        creator_uid: input.creator_uid,
        name: input.name,
        description: input.description,
        avatar_uid,
    };

    let saved = character::save_character(&transaction, character)
        .await
        .map_err(|err| CreateCharacterError::InternalError(err.to_string()))?;

    transaction
        .commit()
        .await
        .map_err(|err| CreateCharacterError::InternalError(err.to_string()))?;

    deps.event_bus
        .publish(CharacterCreatedEvent {
            character: saved.clone(),
            exclude_participants: input.exclude_participants,
        })
        .await;

    Ok(saved)
}
