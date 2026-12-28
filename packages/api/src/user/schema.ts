import z from 'zod';

export const UserSchema = z.object({
  uid: z.string(),
  username: z.string(),
  avatar_uid: z.string().nullable(),
});
