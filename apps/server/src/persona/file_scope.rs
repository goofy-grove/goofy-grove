use sea_orm::DatabaseConnection;

use crate::{
    app::AppDeps,
    file::{
        FileMeta, FilePolicyError, FilePolicyFuture, FileScopePolicy, FileStatus,
        assert_file_matches_policy,
    },
    persona::db::{self, persona::LoadPersonaError},
    platform::config::FilePolicyConfig,
};

struct PersonaFileScopePolicy {
    policy: FilePolicyConfig,
    db: DatabaseConnection,
}

impl FileScopePolicy for PersonaFileScopePolicy {
    fn get_max_size(&self) -> usize {
        self.policy.max_file_size.to_bytes() as usize
    }

    fn can_create<'a>(&'a self, _: &'a str, file: &'a FileMeta) -> FilePolicyFuture<'a> {
        Box::pin(async move {
            assert_file_matches_policy(file.size, &file.content_type, &self.policy)
                .map_err(FilePolicyError::from)
        })
    }

    fn can_read<'a>(&'a self, actor_uid: &'a str, file: &'a FileMeta) -> FilePolicyFuture<'a> {
        Box::pin(async move {
            if file.status == FileStatus::Orphaned {
                return Err(FilePolicyError::AccessDenied);
            }

            if file.status == FileStatus::Created && actor_uid != file.scope_owner_uid {
                return Err(FilePolicyError::AccessDenied);
            }

            if file.status == FileStatus::Activated {
                if file.scope_entity_uid.is_none() {
                    return Err(FilePolicyError::InternalError(
                        "Activated file has no entity uid".to_string(),
                    ));
                }

                let persona_uid = file.scope_entity_uid.clone().unwrap();

                let load_result =
                    db::persona::load_persona(&self.db, &persona_uid, actor_uid).await;

                return match load_result {
                    Ok(_) => Ok(()),
                    Err(LoadPersonaError::NotFound) => {
                        let is_visible_to_user =
                            db::persona::is_visible_to_user(&self.db, &persona_uid, actor_uid)
                                .await
                                .map_err(|err| match err {
                                    LoadPersonaError::NotFound => FilePolicyError::AccessDenied,
                                    LoadPersonaError::InternalError(message) => {
                                        FilePolicyError::InternalError(message)
                                    }
                                })?;

                        if is_visible_to_user {
                            Ok(())
                        } else {
                            Err(FilePolicyError::AccessDenied)
                        }
                    }
                    Err(LoadPersonaError::InternalError(message)) => {
                        Err(FilePolicyError::InternalError(message))
                    }
                };
            }

            Ok(())
        })
    }
}

pub fn register_file_policy(deps: &AppDeps) {
    let mut lock = deps
        .file_scope_registry
        .lock()
        .expect("Cannot lock file_scope_registry");

    lock.register(
        super::AVATAR_SCOPE.to_owned(),
        PersonaFileScopePolicy {
            policy: deps.config.policies.files.persona_avatar.clone(),
            db: deps.db.clone(),
        },
    )
    .expect("Scope `persona_avatar` already exists");
}
