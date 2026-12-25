import { api } from '@shared/api/axios';
import { withValidation } from '@shared/api/common';

import { UserSchema } from './schema';

import type { UpdateUserPayload } from './types';

export const updateMe = withValidation(
  UserSchema,
  async (payload: UpdateUserPayload) => {
    const response = await api.patch('/users/me', payload);

    return response.data as unknown;
  },
);
