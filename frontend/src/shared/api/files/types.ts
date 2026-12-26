import type { FILE_SCOPES } from './constants';

export type FileScope = (typeof FILE_SCOPES)[keyof typeof FILE_SCOPES];
