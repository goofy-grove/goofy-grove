import { api, ApiRequestError, type FileScope } from '@shared/api';

import type { AvatarChange } from './types';

const uploadAvatar = async (scope: FileScope, file: File): Promise<string> => {
  const response = await api.files.upload(scope, file);

  if (response.error) {
    throw new ApiRequestError(response.data);
  }

  return response.data.uid;
};

export const resolveCreateAvatarUid = async (
  scope: FileScope,
  avatarChange: AvatarChange,
): Promise<string | undefined> => {
  if (avatarChange.type !== 'upload') {
    return undefined;
  }

  return uploadAvatar(scope, avatarChange.file);
};

export const resolveUpdateAvatarUid = async (
  scope: FileScope,
  avatarChange: AvatarChange,
): Promise<string | null | undefined> => {
  if (avatarChange.type === 'keep') {
    return undefined;
  }

  if (avatarChange.type === 'remove') {
    return null;
  }

  return uploadAvatar(scope, avatarChange.file);
};
