use thiserror::Error;

use crate::{
    app::AppDeps,
    file::{FilePolicyError, db},
    platform::storage::{LoadStorageError, LocalFileStorage},
};

#[derive(Debug, Clone, Error)]
pub enum GetFileError {
    #[error("File not found")]
    NotFound,

    #[error("Access denied")]
    AccessDenied,

    #[error("Internal error: {0}")]
    InternalError(String),
}

pub async fn get_file(
    deps: &AppDeps,
    file_uid: &str,
    user_uid: &str,
) -> Result<(Vec<u8>, String), GetFileError> {
    let meta = db::load_file(&deps.db, file_uid)
        .await
        .map_err(|err| match err {
            db::LoadFileError::NotFound => GetFileError::NotFound,
            db::LoadFileError::InternalError(message) => GetFileError::InternalError(message),
        })?;

    let policy = {
        let lock = deps
            .file_scope_registry
            .lock()
            .map_err(|err| GetFileError::InternalError(err.to_string()))?;

        lock.get(&meta.scope_kind).ok_or_else(|| {
            GetFileError::InternalError(format!(
                "File policy for scope `{}` is not registered",
                meta.scope_kind
            ))
        })?
    };

    policy
        .can_read(user_uid, &meta)
        .await
        .map_err(|err| match err {
            FilePolicyError::AccessDenied => GetFileError::AccessDenied,
            FilePolicyError::PolicyViolation(_) => GetFileError::AccessDenied,
            FilePolicyError::InternalError(message) => GetFileError::InternalError(message),
        })?;

    let storage = LocalFileStorage::new(deps.config.storage.files_dir.clone());

    let content = storage.load(&meta).await.map_err(|err| match err {
        LoadStorageError::NotFound => GetFileError::NotFound,
        LoadStorageError::InternalError(message) => GetFileError::InternalError(message),
    })?;

    Ok((content, meta.content_type))
}
