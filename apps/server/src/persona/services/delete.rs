use sea_orm::TransactionTrait;
use thiserror::Error;

use crate::{
    app::AppDeps,
    file::{UpdateFileStatusError, orphan_file},
    persona::{
        db::persona::{self},
        events::types::PersonaDeletedEvent,
    },
    platform::events::EventPublisher,
};

#[derive(Debug, Clone, Error)]
pub enum DeletePersonaError {
    #[error("Not found")]
    NotFound,

    #[error("Internal error: {0}")]
    InternalError(String),
}

#[derive(Debug, Clone)]
pub struct DeletePersonaInput {
    pub persona_uid: String,
    pub user_uid: String,
    pub exclude_participants: Vec<String>,
}

pub async fn delete_persona(
    deps: &AppDeps,
    input: DeletePersonaInput,
) -> Result<(), DeletePersonaError> {
    let transaction = deps
        .db
        .begin()
        .await
        .map_err(|err| DeletePersonaError::InternalError(err.to_string()))?;

    let persona = persona::load_persona(&transaction, &input.persona_uid, &input.user_uid)
        .await
        .map_err(|err| match err {
            persona::LoadPersonaError::NotFound => DeletePersonaError::NotFound,
            persona::LoadPersonaError::InternalError(message) => {
                DeletePersonaError::InternalError(message)
            }
        })?;

    if let Some(avatar_uid) = persona.avatar_uid.clone()
        && let Err(UpdateFileStatusError::InternalError(message)) =
            orphan_file(&transaction, &avatar_uid).await
    {
        return Err(DeletePersonaError::InternalError(message));
    }

    persona::delete_persona(&transaction, &input.persona_uid, &input.user_uid)
        .await
        .map_err(|err| match err {
            persona::DeletePersonaError::NotFound => DeletePersonaError::NotFound,
            persona::DeletePersonaError::InternalError(message) => {
                DeletePersonaError::InternalError(message)
            }
        })?;

    transaction
        .commit()
        .await
        .map_err(|err| DeletePersonaError::InternalError(err.to_string()))?;

    deps.event_bus
        .publish(PersonaDeletedEvent {
            persona,
            exclude_participants: input.exclude_participants,
        })
        .await;

    Ok(())
}
