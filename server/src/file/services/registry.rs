use std::{collections::HashMap, pin::Pin, sync::Arc};

use thiserror::Error;

use crate::file::{FileMeta, services::policy::PolicyViolationError};

#[derive(Error, Debug, Clone)]
pub enum FilePolicyError {
    #[error("Access Denied")]
    AccessDenied,

    #[error("Policy violation: {0}")]
    PolicyViolation(#[from] PolicyViolationError),

    #[error("Internal Error: {0}")]
    InternalError(String),
}

pub type FilePolicyFuture<'a> =
    Pin<Box<dyn Future<Output = Result<(), FilePolicyError>> + Send + 'a>>;

pub trait FileScopePolicy: Send + Sync {
    fn get_max_size(&self) -> usize;

    fn can_create<'a>(&'a self, actor_uid: &'a str, file: &'a FileMeta) -> FilePolicyFuture<'a>;

    fn can_read<'a>(&'a self, actor_uid: &'a str, file: &'a FileMeta) -> FilePolicyFuture<'a>;
}

#[derive(Debug, Clone, Error)]
pub enum RegisterScopeError {
    #[error("Scope already registered")]
    ScopeAlreadyRegistered,
}

#[derive(Default)]
pub struct FileScopeRegistry {
    scopes: HashMap<String, Arc<dyn FileScopePolicy>>,
}

impl FileScopeRegistry {
    pub fn register(
        &mut self,
        scope: String,
        policy: impl FileScopePolicy + 'static,
    ) -> Result<(), RegisterScopeError> {
        if self.scopes.contains_key(&scope) {
            return Err(RegisterScopeError::ScopeAlreadyRegistered);
        }

        self.scopes.insert(scope, Arc::new(policy));

        Ok(())
    }

    pub fn get(&self, scope: &str) -> Option<Arc<dyn FileScopePolicy>> {
        self.scopes.get(scope).map(Arc::clone)
    }
}
