use sea_orm::DatabaseConnection;

use crate::{
    app::AppDeps,
    chat::db::{self, LoadChatError},
    file::{
        FileMeta, FilePolicyError, FilePolicyFuture, FileScopePolicy, FileStatus,
        assert_file_matches_policy,
    },
    platform::config::FilePolicyConfig,
};

struct ChatFileScopePolicy {
    policy: FilePolicyConfig,
    db: DatabaseConnection,
}

impl FileScopePolicy for ChatFileScopePolicy {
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
                let chat_uid = file.scope_entity_uid.as_deref().ok_or_else(|| {
                    FilePolicyError::InternalError("Activated file has no entity uid".to_string())
                })?;

                let chat = db::load_chat(&self.db, chat_uid)
                    .await
                    .map_err(|err| match err {
                        LoadChatError::NotFound => FilePolicyError::AccessDenied,
                        LoadChatError::InternalError(message) => {
                            FilePolicyError::InternalError(message)
                        }
                    })?;

                let is_member = chat
                    .members
                    .iter()
                    .any(|member| member.user.uid == actor_uid);

                return if is_member {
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
        ChatFileScopePolicy {
            policy: deps.config.policies.files.chat_avatar.clone(),
            db: deps.db.clone(),
        },
    )
    .expect("Scope `chat_avatar` already exists");
}
