import type { ApiErrorDataSchema } from './api-error-data';
import type { z } from 'zod';

export type ApiFunction<Args = unknown> = (...args: Args[]) => Promise<unknown>;

export type KnownApiErrorData = z.infer<typeof ApiErrorDataSchema>;

export type RawApiErrorData = {
  code: string;
  params?: Record<string, unknown>;
};

export type ApiErrorCode = KnownApiErrorData['code'];
