import { CharacterSchema } from '@shared/api/characters';
import {
  ChatCharacterSchema,
  ChatInfoSchema,
  ChatMemberSchema,
  ChatSchema,
} from '@shared/api/chats';
import { MessageSchema } from '@shared/api/messages';
import { PersonaSchema } from '@shared/api/personas';
import { UserSchema } from '@shared/api/user';

import { UidPayloadSchema } from './schema';

export const SERVER_EVENT_SCHEMAS = {
  'user:updated': UserSchema,
  'persona:created': PersonaSchema,
  'persona:updated': PersonaSchema,
  'persona:deleted': UidPayloadSchema,
  'character:created': CharacterSchema,
  'character:updated': CharacterSchema,
  'character:deleted': UidPayloadSchema,
  'chat:created': ChatSchema,
  'chat:updated': ChatInfoSchema,
  'chat:deleted': UidPayloadSchema,
  'chat:added': ChatSchema,
  'chat:removed': UidPayloadSchema,
  'chat:member_added': ChatMemberSchema,
  'chat:member_removed': ChatMemberSchema,
  'chat:character_added': ChatCharacterSchema,
  'chat:character_removed': ChatCharacterSchema,
  'chat:message_added': MessageSchema,
} as const;
