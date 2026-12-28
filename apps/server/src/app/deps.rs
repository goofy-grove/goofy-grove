use std::sync::{Arc, Mutex};

use sea_orm::DatabaseConnection;
use socketioxide::SocketIo;

use crate::{
    file::FileScopeRegistry,
    platform::{config::Config, events::InMemoryEventBus},
};

#[derive(Clone)]
pub struct AppDeps {
    pub config: Arc<Config>,
    pub db: DatabaseConnection,
    pub event_bus: InMemoryEventBus,
    pub file_scope_registry: Arc<Mutex<FileScopeRegistry>>,
    pub socket: SocketIo,
}
