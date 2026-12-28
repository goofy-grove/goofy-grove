import { createAuth } from './auth/create-auth';
import { createCharactersApi } from './characters';
import { createChatsApi } from './chats';
import { createFilesApi } from './files';
import { createHttpClient } from './http';
import { createMessagesApi } from './messages';
import { createPersonasApi } from './personas';
import { createSocketClient } from './socket/create-socket-client';
import { createUsersApi } from './user';

import type { ApiClient, ApiClientConfig, UnauthorizedListener } from './types';

export const createApiClient = ({
  apiUrl,
  socketUrl,
}: ApiClientConfig): ApiClient => {
  const socket = createSocketClient(socketUrl);

  const http = createHttpClient({
    baseURL: apiUrl,
    getSocketId: () => (socket.socket.connected ? socket.socket.id : undefined),
  });

  const unauthorizedListeners = new Set<UnauthorizedListener>();

  const notifyUnauthorized = () => {
    unauthorizedListeners.forEach((listener) => listener());
  };

  const auth = createAuth({
    http,
    setSocketAuth: socket.setAuth,
    onUnauthorized: notifyUnauthorized,
  });

  return {
    auth,
    users: createUsersApi(http),
    personas: createPersonasApi(http),
    characters: createCharactersApi(http),
    files: createFilesApi(http),
    chats: createChatsApi(http),
    messages: createMessagesApi(http),
    socket,
    onUnauthorized: (listener: UnauthorizedListener) => {
      unauthorizedListeners.add(listener);

      return () => {
        unauthorizedListeners.delete(listener);
      };
    },
  };
};
