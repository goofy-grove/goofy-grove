import z from 'zod';

export const PersonaSettingsSchema = z.discriminatedUnion('mode', [
  z.strictObject({
    type: z.literal('persona'),
    mode: z.literal('create'),
    section: z.literal('general').optional(),
  }),
  z.strictObject({
    type: z.literal('persona'),
    mode: z.literal('edit'),
    uid: z.string().trim().min(1),
    section: z.literal('general').optional(),
  }),
]);
