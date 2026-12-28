mod api;
mod db;
mod events;
mod file_scope;
mod services;

pub const AVATAR_SCOPE: &str = "character_avatar";

pub use api::mount;
pub use db::character::{Character, LoadCharacterError, load_character as get_by_uid};
pub use events::subscribe;
pub use file_scope::register_file_policy;
