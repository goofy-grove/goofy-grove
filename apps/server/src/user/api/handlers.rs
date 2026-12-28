use axum::{Extension, extract::State, response::Response, routing::get};
use serde::Deserialize;
use tracing::error;

use crate::{
    app::AppDeps,
    auth::AuthenticatedUser,
    common::Patch,
    platform::http::{
        error::{ApiError, codes},
        extract::{ExcludeSocketParticipants, ValidatedJson},
        response,
    },
    user::services::update::{UpdateUserError, UpdateUserInput, update_user},
};

#[derive(Debug, Clone, Deserialize)]
struct UpdateUserRequest {
    #[serde(default)]
    avatar_uid: Patch<String>,
}

async fn get_current_user(Extension(user): Extension<AuthenticatedUser>) -> Response {
    response::ok(user)
}

async fn update_current_user(
    Extension(user): Extension<AuthenticatedUser>,
    ExcludeSocketParticipants(exclude_participant): ExcludeSocketParticipants,
    State(deps): State<AppDeps>,
    ValidatedJson(request): ValidatedJson<UpdateUserRequest>,
) -> Result<Response, ApiError> {
    if matches!(&request.avatar_uid, Patch::Missing) {
        return Err(ApiError::bad_request(codes::USER_NO_FIELDS_PROVIDED));
    }

    if let Patch::Value(avatar_uid) = &request.avatar_uid
        && avatar_uid.trim().is_empty()
    {
        return Err(ApiError::bad_request(codes::USER_INVALID_AVATAR));
    }

    let input = UpdateUserInput {
        user_uid: user.uid,
        avatar_uid: request.avatar_uid,
        exclude_participants: exclude_participant.into_iter().collect(),
    };

    let updated = update_user(&deps, input).await.map_err(|err| match err {
        UpdateUserError::InvalidAvatar(_) => ApiError::bad_request(codes::USER_INVALID_AVATAR),
        UpdateUserError::NotFound => ApiError::not_found(codes::USER_NOT_FOUND),
        UpdateUserError::InternalError(_) => {
            error!(target: "user::api::update_current_user", ?err, "Failed to update user");

            ApiError::internal(codes::USER_UPDATE_FAILED)
        }
    })?;

    Ok(response::ok(updated))
}

pub fn routes() -> axum::Router<AppDeps> {
    axum::Router::new().route("/me", get(get_current_user).patch(update_current_user))
}
