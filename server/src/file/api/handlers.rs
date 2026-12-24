use axum::{
    Extension, Router,
    body::Body,
    extract::{Multipart, Path, Query, State},
    http::{StatusCode, header},
    response::Response,
    routing::{get, post},
};
use serde::Deserialize;
use serde_json::json;
use tracing::error;

use crate::{
    app::AppDeps,
    auth::AuthenticatedUser,
    file::services::{
        create::{CreateFileInput, create_file},
        get::{GetFileError, get_file as fetch_file_bytes},
    },
    platform::http::{
        error::{ApiError, codes},
        extract::read_multipart_file,
        response,
    },
};

#[derive(Deserialize)]
pub struct UploadFileQuery {
    scope: Option<String>,
}

#[axum::debug_handler]
async fn get_file(
    Extension(user): Extension<AuthenticatedUser>,
    Path(file_uid): Path<String>,
    State(deps): State<AppDeps>,
) -> Result<Response, ApiError> {
    match fetch_file_bytes(&deps, &file_uid, &user.uid).await {
        Ok((content, content_type)) => Response::builder()
            .status(StatusCode::OK)
            .header(header::CONTENT_TYPE, content_type)
            .header(
                header::CACHE_CONTROL,
                "private, max-age=31536000, immutable",
            )
            .body(Body::from(content))
            .map_err(|_| ApiError::internal(codes::FILE_RESPONSE_BUILD_FAILED)),
        Err(GetFileError::NotFound | GetFileError::AccessDenied) => {
            Err(ApiError::not_found(codes::FILE_NOT_FOUND))
        }
        Err(err) => {
            error!(target: "application::api::get_file", ?err, "Failed to get file");

            Err(ApiError::internal(codes::FILE_GET_FAILED))
        }
    }
}

#[axum::debug_handler]
async fn upload_file(
    Extension(user): Extension<AuthenticatedUser>,
    State(deps): State<AppDeps>,
    Query(query): Query<UploadFileQuery>,
    multipart: Multipart,
) -> Result<Response, ApiError> {
    if query.scope.is_none() {
        return Err(ApiError::bad_request(codes::FILE_INVALID_SCOPE));
    }

    let scope = query.scope.unwrap();

    let policy = {
        let lock = deps.file_scope_registry.lock().map_err(|err| {
            error!(target: "file::api::upload_file", ?err, "Failed to lock file_scope_registry");

            ApiError::internal(codes::FILE_UPLOAD_FAILED)
        })?;

        lock.get(&scope)
            .ok_or(ApiError::bad_request(codes::FILE_INVALID_SCOPE))?
    };

    let (original_name, content_type, content) =
        read_multipart_file(multipart, policy.get_max_size()).await?;

    let input = CreateFileInput {
        content_type,
        original_name,
        scope_kind: scope,
        content,
    };

    create_file(&deps, input, &user.uid)
        .await
        .map_err(Into::into)
        .map(|uid| response::created(json!({"uid": uid})))
}

pub fn routes() -> Router<AppDeps> {
    Router::new()
        .route("/{uid}", get(get_file))
        .route("/", post(upload_file))
}
