use chrono::{DateTime, Utc};
use sea_orm::{
    ActiveValue::Set, ColumnTrait, ConnectionTrait, EntityTrait, QueryFilter, sea_query::Expr,
};
use thiserror::Error;

use crate::platform::database::entities::{files, prelude::Files};

pub const STATUS_CREATED: &str = "created";
pub const STATUS_ACTIVATED: &str = "activated";
pub const STATUS_ORPHANED: &str = "orphaned";

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum FileStatus {
    Created,
    Activated,
    Orphaned,
}

impl From<FileStatus> for String {
    fn from(val: FileStatus) -> Self {
        match val {
            FileStatus::Created => STATUS_CREATED.to_string(),
            FileStatus::Activated => STATUS_ACTIVATED.to_string(),
            FileStatus::Orphaned => STATUS_ORPHANED.to_string(),
        }
    }
}

impl TryFrom<String> for FileStatus {
    type Error = String;

    fn try_from(status: String) -> Result<Self, Self::Error> {
        match status.as_str() {
            STATUS_CREATED => Ok(FileStatus::Created),
            STATUS_ACTIVATED => Ok(FileStatus::Activated),
            STATUS_ORPHANED => Ok(FileStatus::Orphaned),
            other => Err(other.to_string()),
        }
    }
}

#[derive(Debug, Clone)]
pub struct FileMeta {
    pub uid: String,
    pub filename: String,
    pub scope_kind: String,
    pub scope_owner_uid: String,
    pub scope_entity_uid: Option<String>,
    pub uploaded_at: DateTime<Utc>,
    pub status: FileStatus,
    pub original_name: String,
    pub content_type: String,
    pub size: usize,
}

impl TryFrom<files::Model> for FileMeta {
    type Error = LoadFileError;

    fn try_from(model: files::Model) -> Result<Self, Self::Error> {
        let status = FileStatus::try_from(model.status).map_err(|status| {
            LoadFileError::InternalError(format!(
                "File `{}` has unknown status `{status}`",
                model.uid
            ))
        })?;

        Ok(Self {
            uid: model.uid,
            filename: model.filename,
            scope_kind: model.scope_kind,
            scope_owner_uid: model.scope_owner_uid,
            scope_entity_uid: model.scope_entity_uid,
            uploaded_at: model.uploaded_at.into(),
            status,
            original_name: model.original_name,
            content_type: model.content_type,
            size: model.size as usize,
        })
    }
}

#[derive(Debug, Clone, Error)]
pub enum LoadFileError {
    #[error("File not found")]
    NotFound,

    #[error("Internal error: {0}")]
    InternalError(String),
}

#[derive(Debug, Clone, Error)]
pub enum SaveFileError {
    #[error("Internal error: {0}")]
    InternalError(String),
}

#[derive(Debug, Clone, Error)]
pub enum UpdateFileStatusError {
    #[error("Internal error: {0}")]
    InternalError(String),
}

pub async fn load_file(
    connection: &impl ConnectionTrait,
    uid: &str,
) -> Result<FileMeta, LoadFileError> {
    let model = Files::find_by_id(uid)
        .one(connection)
        .await
        .map_err(|err| LoadFileError::InternalError(err.to_string()))?
        .ok_or(LoadFileError::NotFound)?;

    FileMeta::try_from(model)
}

pub async fn save_file(
    connection: &impl ConnectionTrait,
    meta: &FileMeta,
) -> Result<(), SaveFileError> {
    let active = files::ActiveModel {
        uid: Set(meta.uid.clone()),
        filename: Set(meta.filename.clone()),
        scope_kind: Set(meta.scope_kind.clone()),
        scope_owner_uid: Set(meta.scope_owner_uid.clone()),
        scope_entity_uid: Set(meta.scope_entity_uid.clone()),
        uploaded_at: Set(meta.uploaded_at.into()),
        status: Set(meta.status.clone().into()),
        original_name: Set(meta.original_name.clone()),
        content_type: Set(meta.content_type.clone()),
        size: Set(meta.size as i64),
    };

    Files::insert(active)
        .exec(connection)
        .await
        .map_err(|err| SaveFileError::InternalError(err.to_string()))?;

    Ok(())
}

pub async fn activate_file(
    connection: &impl ConnectionTrait,
    uid: &str,
    entity_uid: &str,
) -> Result<(), UpdateFileStatusError> {
    Files::update_many()
        .col_expr(
            files::Column::ScopeEntityUid,
            Expr::value(entity_uid.to_string()),
        )
        .col_expr(
            files::Column::Status,
            Expr::value(STATUS_ACTIVATED.to_string()),
        )
        .filter(files::Column::Uid.eq(uid))
        .exec(connection)
        .await
        .map_err(|err| UpdateFileStatusError::InternalError(err.to_string()))?;

    Ok(())
}

pub async fn orphan_file(
    connection: &impl ConnectionTrait,
    uid: &str,
) -> Result<(), UpdateFileStatusError> {
    Files::update_many()
        .col_expr(
            files::Column::Status,
            Expr::value(STATUS_ORPHANED.to_string()),
        )
        .filter(files::Column::Uid.eq(uid))
        .exec(connection)
        .await
        .map_err(|err| UpdateFileStatusError::InternalError(err.to_string()))?;

    Ok(())
}
