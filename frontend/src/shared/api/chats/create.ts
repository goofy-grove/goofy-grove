import { api } from '@shared/api/axios';
import { withValidation } from '@shared/api/common';

import { ChatSchema } from './schema';

import type { CreateChatPayload } from './types';

export const create = withValidation(
  ChatSchema,
  async (payload: CreateChatPayload) => {
    const response = await api.post('/chats', payload);

    return response.data as unknown;
  },
);
