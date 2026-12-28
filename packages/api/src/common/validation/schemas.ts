import * as z from 'zod';

const RawApiErrorDataSchema = z.object({
  code: z.string(),
  params: z.record(z.string(), z.unknown()).optional(),
});

export const ResponseErrorSchema = z.object({
  error: z.literal(true),
  data: RawApiErrorDataSchema,
});

export const ResponseOkSchema = z.object({
  data: z.unknown(),
  error: z.literal(false),
});
