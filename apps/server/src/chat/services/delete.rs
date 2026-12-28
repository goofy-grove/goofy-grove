use sea_orm::TransactionTrait;
use thiserror::Error;

use crate::{
    app::AppDeps,
    chat::{db, events::deleted::ChatDeletedEvent},
    file::{UpdateFileStatusError, orphan_file},
    platform::events::EventPublisher,
};

#[derive(Debug, Clone, Error)]
pub enum DeleteChatError {
    #[error("Not found")]
    NotFound,

    #[error("Internal error: {0}")]
    Internal(String),
}

#[derive(Debug, Clone)]
pub struct DeleteChatInput {
    pub chat_uid: String,
    pub user_uid: String,
    pub exclude_participants: Vec<String>,
}

pub async fn delete_chat(deps: &AppDeps, input: DeleteChatInput) -> Result<(), DeleteChatError> {
    let transaction = deps
        .db
        .begin()
        .await
        .map_err(|err| DeleteChatError::Internal(err.to_string()))?;

    let chat = db::load_chat_info(&transaction, &input.chat_uid)
        .await
        .map_err(|err| match err {
            db::LoadChatError::NotFound => DeleteChatError::NotFound,
            db::LoadChatError::InternalError(message) => DeleteChatError::Internal(message),
        })?;

    if chat.creator_uid != input.user_uid {
        return Err(DeleteChatError::NotFound);
    }

    if let Some(avatar_uid) = chat.avatar_uid
        && let Err(UpdateFileStatusError::InternalError(message)) =
            orphan_file(&transaction, &avatar_uid).await
    {
        return Err(DeleteChatError::Internal(message));
    }

    db::delete_chat(&transaction, &input.chat_uid)
        .await
        .map_err(|err| match err {
            db::DeleteChatError::InternalError(message) => DeleteChatError::Internal(message),
            db::DeleteChatError::NotFound => DeleteChatError::NotFound,
        })?;

    transaction
        .commit()
        .await
        .map_err(|err| DeleteChatError::Internal(err.to_string()))?;

    deps.event_bus
        .publish(ChatDeletedEvent {
            chat_uid: input.chat_uid,
            exclude_participants: input.exclude_participants,
        })
        .await;

    Ok(())
}
