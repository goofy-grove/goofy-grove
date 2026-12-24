mod api;
mod db;
mod services;

pub use api::mount;
pub use db::{FileMeta, FileStatus, UpdateFileStatusError, orphan_file};
pub use services::{
    avatar_update::{AvatarError, UpdateAvatarInput, update_avatar},
    policy::assert_file_matches_policy,
    rebind::{RebindFileError, RebindFileInput, rebind_file},
    registry::{FilePolicyError, FilePolicyFuture, FileScopePolicy, FileScopeRegistry},
};
