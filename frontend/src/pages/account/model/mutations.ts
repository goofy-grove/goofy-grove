import { useMutation } from '@tanstack/react-query';

import { useAuthStore } from '@entities/auth';

import { api, FILE_SCOPES } from '@shared/api';
import { resolveFileUid, type FileChange } from '@shared/lib';

export const useUpdateCurrentUserMutation = () => {
  const updateUser = useAuthStore((state) => state.updateUser);

  return useMutation({
    mutationFn: async ({ avatarChange }: { avatarChange: FileChange }) => {
      const avatarUid = await resolveFileUid(
        FILE_SCOPES.USER_AVATAR,
        avatarChange,
      );

      if (avatarUid === undefined) {
        throw new Error('Avatar change is required');
      }

      const response = await api.users.updateMe({ avatar_uid: avatarUid });

      if (response.error) {
        throw response.data;
      }

      return response.data;
    },

    onSuccess: (user) => updateUser(user),
  });
};
