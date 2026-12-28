import z from 'zod';

import { withValidation } from '../common';

import { CharacterSchema } from './schema';

import type { HttpClient } from '../http';
import type { CreateCharacterPayload, UpdateCharacterPayload } from './types';

export { CharacterSchema } from './schema';
export type {
  Character,
  CreateCharacterPayload,
  UpdateCharacterPayload,
} from './types';

export const createCharactersApi = (http: HttpClient) => ({
  create: withValidation(
    CharacterSchema,
    async (payload: CreateCharacterPayload) => {
      const response = await http.post('/characters', payload);

      return response.data as unknown;
    },
  ),
  getAll: withValidation(CharacterSchema.array(), async () => {
    const response = await http.get('/characters');

    return response.data as unknown;
  }),
  update: withValidation(
    CharacterSchema,
    async (uid: string, payload: UpdateCharacterPayload) => {
      const response = await http.patch(`/characters/${uid}`, payload);

      return response.data as unknown;
    },
  ),
  remove: withValidation(z.object({}), async (uid: string) => {
    const response = await http.delete(`/characters/${uid}`);

    return response.data as unknown;
  }),
});
