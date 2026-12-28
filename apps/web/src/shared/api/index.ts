import { createApiClient } from '@goofy-grove/api';

export * from '@goofy-grove/api';

export const api = createApiClient({
  apiUrl: import.meta.env.VITE_API_URL,
  socketUrl: import.meta.env.VITE_SOCKET_URL,
});

export const socket = api.socket.socket;
export const subscribeSocketConnect = api.socket.subscribeSocketConnect;
export const subscribeServerEvent = api.socket.subscribeServerEvent;
