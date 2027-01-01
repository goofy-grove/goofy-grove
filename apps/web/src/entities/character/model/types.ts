import type { CharacterSettingsSchema } from './schema';
import type { z } from 'zod';

export type CharacterSettingsTarget = z.infer<typeof CharacterSettingsSchema>;
