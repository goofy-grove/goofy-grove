import { getMe } from './get-me';
import { updateMe } from './update-me';

export { UserSchema } from './schema';
export type { UpdateUserPayload, User } from './types';

export const users = { getMe, updateMe };
