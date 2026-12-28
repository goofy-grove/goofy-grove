import type { CharacterSchema } from './schema';
import type { z } from 'zod';

export type Character = z.infer<typeof CharacterSchema>;

export type CreateCharacterPayload = {
  name: string;
  description: string;
  avatar_uid?: string;
};

export type UpdateCharacterPayload = {
  name?: string;
  description?: string;
  avatar_uid?: string | null;
};
