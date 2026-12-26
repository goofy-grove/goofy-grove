import { api } from '@shared/api/axios';
import { withValidation } from '@shared/api/common';

import { MessageSchema } from './schema';

import type { SendMessageDto } from './types';

export const send = withValidation(
  MessageSchema,
  async (chatUid: string, payload: SendMessageDto) => {
    const response = await api.post(`/chats/${chatUid}/messages`, payload);

    return response.data as unknown;
  },
);
