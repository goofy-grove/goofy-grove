import { isAxiosError } from 'axios';
import * as z from 'zod';

import {
  KnownApiRequestError,
  UnknownApiRequestError,
} from '@shared/api/common/api-request-error';

import { ApiErrorDataSchema } from './api-error-data';
import { ResponseErrorSchema } from './schemas';

import type { ApiFunction } from './types';

export const withValidation = <
  ApiFn extends ApiFunction<Args>,
  Schema extends z.ZodType,
  // NOTE: For better type inference of the result function arguments
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Args = any,
>(
  schema: Schema,
  fn: ApiFn,
) => {
  const OkResponseSchema = z.object({
    error: z.literal(false),
    data: schema,
  });

  return async (
    ...args: Parameters<ApiFn>
  ): Promise<
    | z.infer<typeof OkResponseSchema>
    | {
        error: true;
        data: KnownApiRequestError | UnknownApiRequestError;
      }
  > => {
    let fnResult: unknown;

    try {
      fnResult = await fn(...args);
    } catch (error) {
      if (!isAxiosError(error)) {
        throw error;
      }

      fnResult = error.response?.data;
    }

    const errorResult = ResponseErrorSchema.safeParse(fnResult);

    if (errorResult.success) {
      const knownError = ApiErrorDataSchema.safeParse(errorResult.data.data);

      return {
        error: true,
        data: knownError.success
          ? new KnownApiRequestError(knownError.data)
          : new UnknownApiRequestError(errorResult.data.data),
      };
    }

    return OkResponseSchema.parse(fnResult);
  };
};
