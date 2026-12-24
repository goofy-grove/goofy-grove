import { api } from '@shared/api/axios';
import { withValidation } from '@shared/api/common';

import { CharacterSchema } from './schema';

import type { CreateCharacterPayload } from './types';

export const create = withValidation(
  CharacterSchema,
  async (payload: CreateCharacterPayload) => {
    const response = await api.post('/characters', payload);

    return response.data as unknown;
  },
);
