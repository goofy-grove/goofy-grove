mod api;
mod db;
mod events;
mod file_scope;
mod services;

pub const AVATAR_SCOPE: &str = "persona_avatar";

pub use api::mount;
pub use db::persona::Persona;
pub use events::subscribe;
pub use file_scope::register_file_policy;
