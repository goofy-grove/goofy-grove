import { create } from './create';
import { getAll } from './get-all';
import { remove } from './remove';
import { update } from './update';

export {
  ChatCharacterSchema,
  ChatInfoSchema,
  ChatMemberSchema,
  ChatSchema,
} from './schema';
export const chats = { getAll, create, remove, update };

export type { Chat, ChatMember, ChatCharacterDto } from './types';
