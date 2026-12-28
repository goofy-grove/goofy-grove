import { io } from 'socket.io-client';

import { SOCKET_NAMESPACE, SOCKET_TRANSPORTS } from './constants';
import { SERVER_EVENT_SCHEMAS } from './server-events';

import type { ServerEventName, ServerEventPayload } from './server-events';
import type { SocketClient } from './types';

export const createSocketClient = (socketUrl: string): SocketClient => {
  const socket = io(`${socketUrl}${SOCKET_NAMESPACE}`, {
    transports: SOCKET_TRANSPORTS,
    autoConnect: false,
  });

  const subscribeServerEvent = <E extends ServerEventName>(
    event: E,
    handler: (payload: ServerEventPayload<E>) => void,
  ) => {
    const listener = (rawPayload?: unknown) => {
      const parsedPayload = SERVER_EVENT_SCHEMAS[event].safeParse(rawPayload);

      if (parsedPayload.success) {
        handler(parsedPayload.data as ServerEventPayload<E>);
      }
    };

    socket.on<ServerEventName>(event, listener);

    return () => {
      socket.off<ServerEventName>(event, listener);
    };
  };

  const subscribeSocketConnect = (handler: () => void) => {
    socket.on('connect', handler);

    return () => {
      socket.off('connect', handler);
    };
  };

  const setAuth = (token: string | null) => {
    if (token) {
      socket.auth = { token };

      if (socket.connected) {
        socket.disconnect();
        socket.connect();
      } else {
        socket.connect();
      }
    } else {
      socket.disconnect();
    }
  };

  return {
    socket,
    setAuth,
    subscribeServerEvent,
    subscribeSocketConnect,
  };
};
