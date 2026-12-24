use sea_orm::ConnectionTrait;
use thiserror::Error;

use crate::{
    common::Patch,
    file::{RebindFileError, RebindFileInput, UpdateFileStatusError, db, rebind_file},
};

#[derive(Debug, Clone)]
pub struct UpdateAvatarInput {
    pub current_avatar_uid: Option<String>,
    pub avatar_uid: Patch<String>,
    pub entity_uid: String,
    pub actor_uid: String,
    pub scope_kind: String,
}

#[derive(Debug, Clone, Error)]
pub enum AvatarError {
    #[error("File not found")]
    FileNotFound,

    #[error("Scope mismatch")]
    ScopeMismatch,

    #[error("Invalid file status")]
    InvalidFileStatus,

    #[error("Internal error: {0}")]
    InternalError(String),
}

impl From<RebindFileError> for AvatarError {
    fn from(value: RebindFileError) -> Self {
        match value {
            RebindFileError::FileNotFound => Self::FileNotFound,
            RebindFileError::ScopeMismatch => Self::ScopeMismatch,
            RebindFileError::InvalidFileStatus => Self::InvalidFileStatus,
            RebindFileError::InternalError(message) => Self::InternalError(message),
        }
    }
}

impl From<UpdateFileStatusError> for AvatarError {
    fn from(value: UpdateFileStatusError) -> Self {
        match value {
            UpdateFileStatusError::InternalError(message) => Self::InternalError(message),
        }
    }
}

/// Must be used inside a transaction
pub async fn update_avatar(
    connection: &impl ConnectionTrait,
    input: UpdateAvatarInput,
) -> Result<Option<String>, AvatarError> {
    let UpdateAvatarInput {
        current_avatar_uid,
        avatar_uid,
        entity_uid,
        actor_uid,
        scope_kind,
    } = input;

    match avatar_uid {
        Patch::Missing => Ok(current_avatar_uid),
        Patch::Null => {
            if let Some(avatar_uid) = current_avatar_uid {
                db::orphan_file(connection, &avatar_uid).await?;
            }

            Ok(None)
        }
        Patch::Value(new_avatar_uid) => {
            rebind_file(
                connection,
                RebindFileInput {
                    old_file_uid: current_avatar_uid,
                    new_file_uid: new_avatar_uid.clone(),
                    entity_uid,
                    actor_uid,
                    scope_kind,
                },
            )
            .await?;

            Ok(Some(new_avatar_uid))
        }
    }
}
