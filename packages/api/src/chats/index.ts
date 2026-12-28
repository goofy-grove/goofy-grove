import z from 'zod';

import { withValidation } from '../common';

import { ChatInfoSchema, ChatSchema } from './schema';

import type { HttpClient } from '../http';
import type { CreateChatPayload, UpdateChatPayload } from './types';

export {
  ChatCharacterSchema,
  ChatInfoSchema,
  ChatMemberSchema,
  ChatSchema,
} from './schema';
export type {
  Chat,
  ChatCharacterDto,
  ChatMember,
  CreateChatPayload,
  UpdateChatPayload,
} from './types';

export const createChatsApi = (http: HttpClient) => ({
  getAll: withValidation(ChatSchema.array(), async () => {
    const response = await http.get('/chats');

    return response.data as unknown;
  }),
  create: withValidation(ChatSchema, async (payload: CreateChatPayload) => {
    const response = await http.post('/chats', payload);

    return response.data as unknown;
  }),
  remove: withValidation(z.object({}), async (uid: string) => {
    const response = await http.delete(`/chats/${uid}`);

    return response.data as unknown;
  }),
  update: withValidation(
    ChatInfoSchema,
    async (uid: string, payload: UpdateChatPayload) => {
      const response = await http.patch(`/chats/${uid}`, payload);

      return response.data as unknown;
    },
  ),
});
