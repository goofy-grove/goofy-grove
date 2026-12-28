use sea_orm::ConnectionTrait;
use thiserror::Error;

use crate::file::{
    FileStatus,
    db::{self, LoadFileError},
};

#[derive(Debug, Clone)]
pub struct RebindFileInput {
    pub old_file_uid: Option<String>,
    pub new_file_uid: String,
    pub entity_uid: String,
    pub actor_uid: String,
    pub scope_kind: String,
}

#[derive(Debug, Clone, Error)]
pub enum RebindFileError {
    #[error("File not found")]
    FileNotFound,

    #[error("Scope mismatch")]
    ScopeMismatch,

    #[error("Invalid file status")]
    InvalidFileStatus,

    #[error("Internal error: {0}")]
    InternalError(String),
}

impl From<LoadFileError> for RebindFileError {
    fn from(value: LoadFileError) -> Self {
        match value {
            LoadFileError::NotFound => RebindFileError::FileNotFound,
            LoadFileError::InternalError(err) => RebindFileError::InternalError(err),
        }
    }
}

/// Must be used inside a transaction
pub async fn rebind_file(
    connection: &impl ConnectionTrait,
    input: RebindFileInput,
) -> Result<(), RebindFileError> {
    let RebindFileInput {
        old_file_uid,
        new_file_uid,
        entity_uid,
        actor_uid,
        scope_kind,
    } = input;

    let old_file = match old_file_uid {
        Some(old_file_uid) => match db::load_file(connection, &old_file_uid).await {
            Ok(old_file) => {
                if old_file.scope_kind != scope_kind
                    || old_file.scope_entity_uid.as_deref() != Some(entity_uid.as_str())
                    || old_file.scope_owner_uid != actor_uid
                {
                    return Err(RebindFileError::ScopeMismatch);
                }

                if old_file.status != FileStatus::Activated {
                    return Err(RebindFileError::InvalidFileStatus);
                }

                Some(old_file)
            }
            Err(LoadFileError::NotFound) => None,
            Err(err) => return Err(err.into()),
        },
        None => None,
    };

    let new_file = db::load_file(connection, &new_file_uid).await?;

    if old_file
        .as_ref()
        .is_some_and(|old_file| old_file.uid == new_file.uid)
    {
        return Ok(());
    }

    if new_file.scope_kind != scope_kind
        || new_file.scope_owner_uid != actor_uid
        || new_file.scope_entity_uid.is_some()
    {
        return Err(RebindFileError::ScopeMismatch);
    }

    if new_file.status != FileStatus::Created {
        return Err(RebindFileError::InvalidFileStatus);
    }

    if let Some(old_file) = old_file {
        db::orphan_file(connection, &old_file.uid)
            .await
            .map_err(|err| RebindFileError::InternalError(err.to_string()))?;
    }

    db::activate_file(connection, &new_file_uid, &entity_uid)
        .await
        .map_err(|err| RebindFileError::InternalError(err.to_string()))?;

    Ok(())
}
