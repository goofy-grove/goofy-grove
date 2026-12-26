import { auth } from './auth';
import { characters } from './characters';
import { chats } from './chats';
import { files } from './files';
import { messages } from './messages';
import { personas } from './personas';
import { users } from './user';

export type { Character } from './characters';
export type { Chat } from './chats';
export * from './common';
export { FILE_SCOPES } from './files';
export type { FileScope } from './files';
export type { MessageDto, MessagesPageDto, SendMessageDto } from './messages';
export type { Persona } from './personas';
export * from './socket';
export { UserSchema } from './user';
export type { User } from './user';

export const api = {
  auth,
  users,
  personas,
  characters,
  files,
  chats,
  messages,
};
