import type { SERVER_EVENT_SCHEMAS } from './constants';
import type { z } from 'zod';

export type ServerEventName = keyof typeof SERVER_EVENT_SCHEMAS;

export type ServerEventPayload<E extends ServerEventName> = z.infer<
  (typeof SERVER_EVENT_SCHEMAS)[E]
>;
