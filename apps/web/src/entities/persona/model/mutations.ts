import { useMutation } from '@tanstack/react-query';

import { api, FILE_SCOPES } from '@shared/api';
import { resolveFileUid } from '@shared/lib';
import type { FileChange } from '@shared/lib';

import { PERSONAS_QUERY_KEY } from './constants';
import {
  applyPersonaCreated,
  applyPersonaUpdated,
  applyPersonaDeleted,
} from './realtime';

export const useCreatePersonaMutation = () =>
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
        FILE_SCOPES.PERSONA_AVATAR,
        avatarChange,
      );

      return api.personas.create({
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
        queryKey: [PERSONAS_QUERY_KEY],
        exact: true,
      });
      applyPersonaCreated(context.client, result.data);
    },
  });

export const useUpdatePersonaMutation = () =>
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
        FILE_SCOPES.PERSONA_AVATAR,
        avatarChange,
      );

      return api.personas.update(uid, {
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
        queryKey: [PERSONAS_QUERY_KEY],
        exact: true,
      });
      applyPersonaUpdated(context.client, result.data);
    },
  });

export const useDeletePersonaMutation = () =>
  useMutation({
    mutationFn: ({ uid }: { uid: string }) => api.personas.remove(uid),

    onSuccess: async (result, { uid }, __, context) => {
      if (result.error) {
        throw result.data;
      }

      await context.client.cancelQueries({
        queryKey: [PERSONAS_QUERY_KEY],
        exact: true,
      });
      applyPersonaDeleted(context.client, uid);
    },
  });
