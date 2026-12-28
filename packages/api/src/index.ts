export { createApiClient } from './create-api-client';
export type { ApiClient, ApiClientConfig, UnauthorizedListener } from './types';

export {
  ChatCharacterSchema,
  ChatInfoSchema,
  ChatMemberSchema,
  ChatSchema,
} from './chats';
export type {
  Chat,
  ChatCharacterDto,
  ChatMember,
  CreateChatPayload,
  UpdateChatPayload,
} from './chats';

export { CharacterSchema } from './characters';
export type {
  Character,
  CreateCharacterPayload,
  UpdateCharacterPayload,
} from './characters';

export * from './common';

export { FILE_SCOPES } from './files';
export type { FileScope } from './files';

export {
  MessageAuthorSchema,
  MessageAuthorUidSchema,
  MessageInfoSchema,
  MessageSchema,
  MessagesPageSchema,
  SendMessageSchema,
} from './messages';
export type {
  GetPaginatedPayload,
  MessageAuthorDto,
  MessageAuthorUidDto,
  MessageDto,
  MessageInfoDto,
  MessagesPageDto,
  SendMessageDto,
} from './messages';

export { PersonaSchema } from './personas';
export type {
  CreatePersonaPayload,
  Persona,
  UpdatePersonaPayload,
} from './personas';

export { SERVER_EVENT_SCHEMAS, UidPayloadSchema } from './socket/server-events';
export type {
  ServerEventName,
  ServerEventPayload,
} from './socket/server-events';

export { UserSchema } from './user';
export type { UpdateUserPayload, User } from './user';
