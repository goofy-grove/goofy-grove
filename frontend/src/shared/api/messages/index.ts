import { getPaginated } from './get-paginated';
import { send } from './send';

export {
  MessageSchema,
  MessageInfoSchema,
  MessageAuthorSchema,
  MessageAuthorUidSchema,
  MessagesPageSchema,
  SendMessageSchema,
} from './schema';

export type {
  MessageDto,
  MessageAuthorDto,
  MessagesPageDto,
  SendMessageDto,
  MessageInfoDto,
  MessageAuthorUidDto,
} from './types';

export const messages = { getPaginated, send };
