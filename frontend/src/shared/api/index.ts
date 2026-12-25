import { auth } from './auth';
import { characters } from './characters';
import { chats } from './chats';
import { files } from './files';
import { messages } from './messages';
import { personas } from './personas';
import { users } from './user';

export * from './common';
export * from './socket';
export { FILE_SCOPES } from './files';
export { UserSchema } from './user';
export type { FileScope } from './files';
export type { Character } from './characters';
export type { Persona } from './personas';
export type { User } from './user';
export type { Chat } from './chats';
export type { MessageDto, SendMessageDto } from './messages';

export const api = {
  auth,
  users,
  personas,
  characters,
  files,
  chats,
  messages,
};
