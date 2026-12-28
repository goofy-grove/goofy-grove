use sea_orm::TransactionTrait;
use thiserror::Error;

use crate::{
    app::AppDeps,
    common::Patch,
    file::{AvatarError, UpdateAvatarInput, update_avatar},
    platform::events::EventPublisher,
    user::{
        AVATAR_SCOPE,
        db::user::{self, LoadUserError, User},
        events::types::UserUpdatedEvent,
    },
};

#[derive(Debug, Clone, Error)]
pub enum UpdateUserError {
    #[error("Not found")]
    NotFound,

    #[error("Invalid avatar: {0}")]
    InvalidAvatar(AvatarError),

    #[error("Internal error: {0}")]
    InternalError(String),
}

impl From<AvatarError> for UpdateUserError {
    fn from(err: AvatarError) -> Self {
        match err {
            AvatarError::InternalError(message) => Self::InternalError(message),
            err => Self::InvalidAvatar(err),
        }
    }
}

#[derive(Debug, Clone)]
pub struct UpdateUserInput {
    pub user_uid: String,
    pub avatar_uid: Patch<String>,
    pub exclude_participants: Vec<String>,
}

pub async fn update_user(deps: &AppDeps, input: UpdateUserInput) -> Result<User, UpdateUserError> {
    let transaction = deps
        .db
        .begin()
        .await
        .map_err(|err| UpdateUserError::InternalError(err.to_string()))?;

    let (user, credentials) = user::load_user_by_uid(&transaction, &input.user_uid)
        .await
        .map_err(|err| match err {
            LoadUserError::NotFound => UpdateUserError::NotFound,
            LoadUserError::InternalError(message) => UpdateUserError::InternalError(message),
        })?;

    let avatar_uid = update_avatar(
        &transaction,
        UpdateAvatarInput {
            current_avatar_uid: user.avatar_uid.clone(),
            avatar_uid: input.avatar_uid,
            entity_uid: user.uid.clone(),
            actor_uid: input.user_uid.clone(),
            scope_kind: AVATAR_SCOPE.to_string(),
        },
    )
    .await?;

    let updated = User {
        uid: user.uid,
        name: user.name,
        avatar_uid,
    };

    let saved = user::save_user(&transaction, updated, credentials)
        .await
        .map_err(|err| match err {
            LoadUserError::NotFound => UpdateUserError::NotFound,
            LoadUserError::InternalError(message) => UpdateUserError::InternalError(message),
        })?;

    transaction
        .commit()
        .await
        .map_err(|err| UpdateUserError::InternalError(err.to_string()))?;

    deps.event_bus
        .publish(UserUpdatedEvent {
            user: saved.clone(),
            exclude_participants: input.exclude_participants,
        })
        .await;

    Ok(saved)
}
