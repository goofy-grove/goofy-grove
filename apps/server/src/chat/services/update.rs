use sea_orm::TransactionTrait;
use thiserror::Error;

use crate::{
    app::AppDeps,
    chat::{
        AVATAR_SCOPE,
        db::{self, ChatInfo},
        events::updated::ChatUpdatedEvent,
    },
    common::Patch,
    file::{AvatarError, UpdateAvatarInput, update_avatar},
    platform::events::EventPublisher,
};

#[derive(Debug, Clone, Error)]
pub enum UpdateChatError {
    #[error("Internal error: {0}")]
    Internal(String),

    #[error("Invalid avatar: {0}")]
    InvalidAvatar(AvatarError),

    #[error("Not found")]
    NotFound,
}

impl From<AvatarError> for UpdateChatError {
    fn from(err: AvatarError) -> Self {
        match err {
            AvatarError::InternalError(message) => Self::Internal(message),
            err => Self::InvalidAvatar(err),
        }
    }
}

#[derive(Debug, Clone)]
pub struct UpdateChatInput {
    pub chat_uid: String,
    pub initiator_uid: String,
    pub name: Option<String>,
    pub avatar_uid: Patch<String>,
    pub exclude_participants: Vec<String>,
}

pub async fn update_chat(
    deps: &AppDeps,
    input: UpdateChatInput,
) -> Result<ChatInfo, UpdateChatError> {
    let transaction = deps
        .db
        .begin()
        .await
        .map_err(|err| UpdateChatError::Internal(err.to_string()))?;

    let mut chat = db::load_chat_info(&transaction, &input.chat_uid)
        .await
        .map_err(|err| match err {
            db::LoadChatError::InternalError(err) => UpdateChatError::Internal(err),
            db::LoadChatError::NotFound => UpdateChatError::NotFound,
        })?;

    if chat.creator_uid != input.initiator_uid {
        return Err(UpdateChatError::NotFound);
    }

    if let Some(name) = input.name {
        chat.name = name;
    }

    chat.avatar_uid = update_avatar(
        &transaction,
        UpdateAvatarInput {
            current_avatar_uid: chat.avatar_uid.clone(),
            avatar_uid: input.avatar_uid,
            entity_uid: chat.uid.clone(),
            actor_uid: input.initiator_uid.clone(),
            scope_kind: AVATAR_SCOPE.to_string(),
        },
    )
    .await?;

    let saved = db::save_chat(&transaction, chat)
        .await
        .map_err(|err| UpdateChatError::Internal(err.to_string()))?;

    transaction
        .commit()
        .await
        .map_err(|err| UpdateChatError::Internal(err.to_string()))?;

    deps.event_bus
        .publish(ChatUpdatedEvent {
            chat: saved.clone(),
            exclude_participants: input.exclude_participants,
        })
        .await;

    Ok(saved)
}
