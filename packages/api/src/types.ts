import type { AuthApi } from './auth/types';
import type { createCharactersApi } from './characters';
import type { createChatsApi } from './chats';
import type { createFilesApi } from './files';
import type { createMessagesApi } from './messages';
import type { createPersonasApi } from './personas';
import type { SocketClient } from './socket/types';
import type { createUsersApi } from './user';

export type UnauthorizedListener = () => void;

export interface ApiClientConfig {
  apiUrl: string;
  socketUrl: string;
}

export interface ApiClient {
  auth: AuthApi;
  users: ReturnType<typeof createUsersApi>;
  personas: ReturnType<typeof createPersonasApi>;
  characters: ReturnType<typeof createCharactersApi>;
  files: ReturnType<typeof createFilesApi>;
  chats: ReturnType<typeof createChatsApi>;
  messages: ReturnType<typeof createMessagesApi>;
  socket: SocketClient;
  onUnauthorized: (listener: UnauthorizedListener) => () => void;
}
