import { useMutation } from '@tanstack/react-query';

import { api, FILE_SCOPES } from '@shared/api';
import { resolveFileUid } from '@shared/lib';
import type { FileChange } from '@shared/lib';

import { CHARACTERS_QUERY_KEY } from './constants';
import {
  applyCharacterCreated,
  applyCharacterUpdated,
  applyCharacterDeleted,
} from './realtime';

export const useCreateCharacterMutation = () =>
  useMutation({
    mutationFn: async ({
      name,
      description,
      avatarChange,
    }: {
      name: string;
      description: string;
      avatarChange: FileChange;
    }) => {
      const avatarUid = await resolveFileUid(
        FILE_SCOPES.CHARACTER_AVATAR,
        avatarChange,
      );

      return api.characters.create({
        name,
        description,
        ...(avatarUid ? { avatar_uid: avatarUid } : {}),
      });
    },

    onSuccess: async (result, _, __, context) => {
      if (result.error) {
        throw result.data;
      }

      await context.client.cancelQueries({
        queryKey: [CHARACTERS_QUERY_KEY],
        exact: true,
      });
      applyCharacterCreated(context.client, result.data);
    },
  });

export const useUpdateCharacterMutation = () =>
  useMutation({
    mutationFn: async ({
      uid,
      name,
      description,
      avatarChange,
    }: {
      uid: string;
      name: string;
      description: string;
      avatarChange: FileChange;
    }) => {
      const avatarUid = await resolveFileUid(
        FILE_SCOPES.CHARACTER_AVATAR,
        avatarChange,
      );

      return api.characters.update(uid, {
        name,
        description,
        ...(avatarUid !== undefined ? { avatar_uid: avatarUid } : {}),
      });
    },

    onSuccess: async (result, _, __, context) => {
      if (result.error) {
        throw result.data;
      }

      await context.client.cancelQueries({
        queryKey: [CHARACTERS_QUERY_KEY],
        exact: true,
      });
      applyCharacterUpdated(context.client, result.data);
    },
  });

export const useDeleteCharacterMutation = () =>
  useMutation({
    mutationFn: ({ uid }: { uid: string }) => api.characters.remove(uid),

    onSuccess: async (result, { uid }, __, context) => {
      if (result.error) {
        throw result.data;
      }

      await context.client.cancelQueries({
        queryKey: [CHARACTERS_QUERY_KEY],
        exact: true,
      });
      applyCharacterDeleted(context.client, uid);
    },
  });
