use std::path::Path;

use chrono::Utc;
use thiserror::Error;

use crate::{
    app::AppDeps,
    file::{
        FilePolicyError,
        db::{self, FileMeta, FileStatus},
        services::policy::PolicyViolationError,
    },
    platform::{
        storage::{LocalFileStorage, SaveStorageError},
        util,
    },
};

#[derive(Debug, Clone)]
pub struct CreateFileInput {
    pub content_type: String,
    pub original_name: String,
    pub scope_kind: String,
    pub content: Vec<u8>,
}

#[derive(Debug, Clone, Error)]
pub enum CreateFileError {
    #[error("Access denied")]
    AccessDenied,

    #[error("Policy violation")]
    PolicyViolation(#[from] PolicyViolationError),

    #[error("Policy for scope not found")]
    PolicyForScopeNotFound,

    #[error("Internal error: {0}")]
    InternalError(String),
}

pub fn resolve_filename(file_id: &str, original_name: &str) -> String {
    let extension = Path::new(original_name)
        .extension()
        .and_then(|value| value.to_str())
        .map(|ext| format!(".{ext}"))
        .unwrap_or_default();

    format!("{file_id}{extension}")
}

pub async fn create_file(
    deps: &AppDeps,
    input: CreateFileInput,
    user_uid: &str,
) -> Result<String, CreateFileError> {
    let uid = util::uid_generator::generate_uid("file");
    let filename = resolve_filename(&uid, &input.original_name);
    let meta = FileMeta {
        uid: uid.clone(),
        filename,
        scope_kind: input.scope_kind.clone(),
        scope_entity_uid: None,
        scope_owner_uid: user_uid.to_string(),
        uploaded_at: Utc::now(),
        status: FileStatus::Created,
        original_name: input.original_name,
        content_type: input.content_type,
        size: input.content.len(),
    };

    let policy = {
        let lock = deps
            .file_scope_registry
            .lock()
            .map_err(|err| CreateFileError::InternalError(err.to_string()))?;

        lock.get(&input.scope_kind)
            .ok_or(CreateFileError::PolicyForScopeNotFound)?
    };

    policy
        .can_create(user_uid, &meta)
        .await
        .map_err(|err| match err {
            FilePolicyError::AccessDenied => CreateFileError::AccessDenied,
            FilePolicyError::PolicyViolation(violation) => {
                CreateFileError::PolicyViolation(violation)
            }
            FilePolicyError::InternalError(message) => CreateFileError::InternalError(message),
        })?;

    let storage = LocalFileStorage::new(deps.config.storage.files_dir.clone());

    storage
        .save(&meta, &input.content)
        .await
        .map_err(|err| match err {
            SaveStorageError::InternalError(message) => CreateFileError::InternalError(message),
        })?;

    match db::save_file(&deps.db, &meta).await {
        Ok(()) => Ok(uid),
        Err(err) => {
            let _ = storage.delete(&meta).await;

            Err(CreateFileError::InternalError(err.to_string()))
        }
    }
}
