import type { PersonaSchema } from './schema';
import type { z } from 'zod';

export type Persona = z.infer<typeof PersonaSchema>;

export type CreatePersonaPayload = {
  name: string;
  description: string;
  avatar_uid?: string;
};

export type UpdatePersonaPayload = {
  name?: string;
  description?: string;
  avatar_uid?: string | null;
};
