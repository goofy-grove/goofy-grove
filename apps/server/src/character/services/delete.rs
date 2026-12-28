use sea_orm::TransactionTrait;
use thiserror::Error;

use crate::{
    app::AppDeps,
    character::{db::character, events::types::CharacterDeletedEvent},
    file::{UpdateFileStatusError, orphan_file},
    platform::events::EventPublisher,
};

#[derive(Debug, Clone, Error)]
pub enum DeleteCharacterError {
    #[error("Not found")]
    NotFound,

    #[error("Internal error: {0}")]
    InternalError(String),
}

#[derive(Debug, Clone)]
pub struct DeleteCharacterInput {
    pub character_uid: String,
    pub user_uid: String,
    pub exclude_participants: Vec<String>,
}

pub async fn delete_character(
    deps: &AppDeps,
    input: DeleteCharacterInput,
) -> Result<(), DeleteCharacterError> {
    let transaction = deps
        .db
        .begin()
        .await
        .map_err(|err| DeleteCharacterError::InternalError(err.to_string()))?;

    let character = character::load_character(&transaction, &input.character_uid)
        .await
        .map_err(|err| match err {
            character::LoadCharacterError::NotFound => DeleteCharacterError::NotFound,
            character::LoadCharacterError::InternalError(message) => {
                DeleteCharacterError::InternalError(message)
            }
        })?;

    if character.creator_uid != input.user_uid {
        return Err(DeleteCharacterError::NotFound);
    }

    if let Some(avatar_uid) = character.avatar_uid
        && let Err(UpdateFileStatusError::InternalError(message)) =
            orphan_file(&transaction, &avatar_uid).await
    {
        return Err(DeleteCharacterError::InternalError(message));
    }

    character::delete_character(&transaction, &input.character_uid, &input.user_uid)
        .await
        .map_err(|err| match err {
            character::DeleteCharacterError::NotFound => DeleteCharacterError::NotFound,
            character::DeleteCharacterError::InternalError(message) => {
                DeleteCharacterError::InternalError(message)
            }
        })?;

    transaction
        .commit()
        .await
        .map_err(|err| DeleteCharacterError::InternalError(err.to_string()))?;

    deps.event_bus
        .publish(CharacterDeletedEvent {
            character_uid: input.character_uid,
            creator_uid: input.user_uid,
            exclude_participants: input.exclude_participants,
        })
        .await;

    Ok(())
}
