import { CharacterSchema } from '../../characters/schema';
import {
  ChatCharacterSchema,
  ChatInfoSchema,
  ChatMemberSchema,
  ChatSchema,
} from '../../chats/schema';
import { MessageSchema } from '../../messages/schema';
import { PersonaSchema } from '../../personas/schema';
import { UserSchema } from '../../user/schema';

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
