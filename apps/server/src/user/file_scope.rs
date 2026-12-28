use crate::{
    app::AppDeps,
    file::{
        FileMeta, FilePolicyError, FilePolicyFuture, FileScopePolicy, FileStatus,
        assert_file_matches_policy,
    },
    platform::config::FilePolicyConfig,
};

struct UserFileScopePolicy {
    policy: FilePolicyConfig,
}

impl FileScopePolicy for UserFileScopePolicy {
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
            if file.status == FileStatus::Orphaned || actor_uid != file.scope_owner_uid {
                return Err(FilePolicyError::AccessDenied);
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
        UserFileScopePolicy {
            policy: deps.config.policies.files.user_avatar.clone(),
        },
    )
    .expect("Scope `user_avatar` already exists");
}
