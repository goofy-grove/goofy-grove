import z from 'zod';

import { CharacterSettingsSchema } from '@entities/character';
import { ChatSettingsSchema } from '@entities/chat';
import { PersonaSettingsSchema } from '@entities/persona';

export const SettingsSchema = z.union([
  CharacterSettingsSchema,
  ChatSettingsSchema,
  PersonaSettingsSchema,
]);
