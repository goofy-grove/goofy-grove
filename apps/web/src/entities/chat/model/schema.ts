import z from 'zod';

export const ChatSettingsSchema = z.discriminatedUnion('mode', [
  z.strictObject({
    type: z.literal('chat'),
    mode: z.literal('create'),
    section: z.literal('general').optional(),
  }),
  z.strictObject({
    type: z.literal('chat'),
    mode: z.literal('edit'),
    uid: z.string().trim().min(1),
    section: z.literal('general').optional(),
  }),
]);
