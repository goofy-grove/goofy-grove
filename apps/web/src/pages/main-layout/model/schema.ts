import z from 'zod';

import { CharacterSettingsSchema } from '@entities/character';
import { PersonaSettingsSchema } from '@entities/persona';

export const SettingsSchema = z.union([
  CharacterSettingsSchema,
  PersonaSettingsSchema,
]);
