import { withValidation } from '../common';

import { MessageSchema, MessagesPageSchema } from './schema';

import type { HttpClient } from '../http';
import type { GetPaginatedPayload, SendMessageDto } from './types';

export {
  MessageAuthorSchema,
  MessageAuthorUidSchema,
  MessageInfoSchema,
  MessageSchema,
  MessagesPageSchema,
  SendMessageSchema,
} from './schema';

export type {
  GetPaginatedPayload,
  MessageAuthorDto,
  MessageAuthorUidDto,
  MessageDto,
  MessageInfoDto,
  MessagesPageDto,
  SendMessageDto,
} from './types';

export const createMessagesApi = (http: HttpClient) => ({
  getPaginated: withValidation(
    MessagesPageSchema,
    async ({ chatUid, limit, page }: GetPaginatedPayload) => {
      const result = await http.get(`/chats/${chatUid}/messages`, {
        params: { limit, page },
      });

      return result.data as unknown;
    },
  ),
  send: withValidation(
    MessageSchema,
    async (chatUid: string, payload: SendMessageDto) => {
      const response = await http.post(`/chats/${chatUid}/messages`, payload);

      return response.data as unknown;
    },
  ),
});
