import z from 'zod';

export const UidPayloadSchema = z.object({
  uid: z.string(),
});
