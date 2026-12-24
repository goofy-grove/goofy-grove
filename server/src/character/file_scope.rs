use sea_orm::DatabaseConnection;

use crate::{
    app::AppDeps,
    character::db::character::{self, LoadCharacterError},
    file::{
        FileMeta, FilePolicyError, FilePolicyFuture, FileScopePolicy, FileStatus,
        assert_file_matches_policy,
    },
    platform::config::FilePolicyConfig,
};

struct CharacterFileScopePolicy {
    policy: FilePolicyConfig,
    db: DatabaseConnection,
}

impl FileScopePolicy for CharacterFileScopePolicy {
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
                let character_uid = file.scope_entity_uid.as_deref().ok_or_else(|| {
                    FilePolicyError::InternalError("Activated file has no entity uid".to_string())
                })?;

                match character::load_character(&self.db, character_uid).await {
                    Ok(character)
                        if actor_uid == file.scope_owner_uid
                            && character.creator_uid == actor_uid =>
                    {
                        return Ok(());
                    }
                    Ok(_) | Err(LoadCharacterError::NotFound) => {}
                    Err(LoadCharacterError::InternalError(message)) => {
                        return Err(FilePolicyError::InternalError(message));
                    }
                }

                let is_visible_to_user =
                    character::is_visible_to_user(&self.db, character_uid, actor_uid)
                        .await
                        .map_err(|err| match err {
                            LoadCharacterError::NotFound => FilePolicyError::AccessDenied,
                            LoadCharacterError::InternalError(message) => {
                                FilePolicyError::InternalError(message)
                            }
                        })?;

                return if is_visible_to_user {
                    Ok(())
                } else {
                    Err(FilePolicyError::AccessDenied)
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
        CharacterFileScopePolicy {
            policy: deps.config.policies.files.character_avatar.clone(),
            db: deps.db.clone(),
        },
    )
    .expect("Scope `character_avatar` already exists");
}
