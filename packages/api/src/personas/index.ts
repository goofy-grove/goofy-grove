import z from 'zod';

import { withValidation } from '../common';

import { PersonaSchema } from './schema';

import type { HttpClient } from '../http';
import type { CreatePersonaPayload, UpdatePersonaPayload } from './types';

export { PersonaSchema } from './schema';
export type {
  CreatePersonaPayload,
  Persona,
  UpdatePersonaPayload,
} from './types';

export const createPersonasApi = (http: HttpClient) => ({
  create: withValidation(
    PersonaSchema,
    async (payload: CreatePersonaPayload) => {
      const response = await http.post('/personas', payload);

      return response.data as unknown;
    },
  ),
  getAll: withValidation(PersonaSchema.array(), async () => {
    const response = await http.get('/personas');

    return response.data as unknown;
  }),
  update: withValidation(
    PersonaSchema,
    async (uid: string, payload: UpdatePersonaPayload) => {
      const response = await http.patch(`/personas/${uid}`, payload);

      return response.data as unknown;
    },
  ),
  remove: withValidation(z.object({}), async (uid: string) => {
    const response = await http.delete(`/personas/${uid}`);

    return response.data as unknown;
  }),
});
