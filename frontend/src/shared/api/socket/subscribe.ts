import { SERVER_EVENT_SCHEMAS } from './server-events';
import { socket } from './socket';

import type { ServerEventName, ServerEventPayload } from './server-events';

export const subscribeServerEvent = <E extends ServerEventName>(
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
