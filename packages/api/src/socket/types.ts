import type { ServerEventName, ServerEventPayload } from './server-events';
import type { Socket } from 'socket.io-client';

export interface SocketClient {
  socket: Socket;
  setAuth: (token: string | null) => void;
  subscribeServerEvent: <E extends ServerEventName>(
    event: E,
    handler: (payload: ServerEventPayload<E>) => void,
  ) => () => void;
  subscribeSocketConnect: (handler: () => void) => () => void;
}
