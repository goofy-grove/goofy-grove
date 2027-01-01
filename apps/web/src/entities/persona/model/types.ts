import type { PersonaSettingsSchema } from './schema';
import type { z } from 'zod';

export type PersonaSettingsTarget = z.infer<typeof PersonaSettingsSchema>;
