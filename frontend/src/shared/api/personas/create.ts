import { api } from '@shared/api/axios';
import { withValidation } from '@shared/api/common';

import { PersonaSchema } from './schema';

import type { CreatePersonaPayload } from './types';

export const create = withValidation(
  PersonaSchema,
  async (payload: CreatePersonaPayload) => {
    const response = await api.post('/personas', payload);

    return response.data as unknown;
  },
);
