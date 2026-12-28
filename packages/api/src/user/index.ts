import { withValidation } from '../common';

import { UserSchema } from './schema';

import type { HttpClient } from '../http';
import type { UpdateUserPayload } from './types';

export { UserSchema } from './schema';
export type { UpdateUserPayload, User } from './types';

export const createUsersApi = (http: HttpClient) => ({
  getMe: withValidation(UserSchema, async () => {
    const response = await http.get('/users/me');

    return response.data as unknown;
  }),
  updateMe: withValidation(UserSchema, async (payload: UpdateUserPayload) => {
    const response = await http.patch('/users/me', payload);

    return response.data as unknown;
  }),
});
