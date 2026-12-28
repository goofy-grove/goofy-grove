import { useMutation, type InfiniteData } from '@tanstack/react-query';
import { v7 } from 'uuid';

import { useAuthStore } from '@entities/auth';

import {
  api,
  FILE_SCOPES,
  type Chat,
  type MessagesPageDto,
  type SendMessageDto,
} from '@shared/api';
import { resolveFileUid, type FileChange } from '@shared/lib';

import { CHATS_QUERY_KEY } from './constants';
import { getMessagesQueryKey } from './query';

export const useCreateChatMutation = () =>
  useMutation({
    mutationFn: async ({
      name,
      avatarChange,
    }: {
      name: string;
      avatarChange: FileChange;
    }) => {
      const avatarUid = await resolveFileUid(
        FILE_SCOPES.CHAT_AVATAR,
        avatarChange,
      );

      return api.chats.create({
        name,
        ...(avatarUid ? { avatar_uid: avatarUid } : {}),
      });
    },

    onMutate: async ({ name }, context) => {
      await context.client.cancelQueries({ queryKey: [CHATS_QUERY_KEY] });

      const currentUser = useAuthStore.getState().currentUser;

      if (!currentUser) {
        throw new Error('User is not logged in');
      }

      const chatUid = v7();

      const optimisticResult: Chat = {
        uid: chatUid,
        name,
        created_at: new Date(),
        creator_uid: currentUser.uid,
        avatar_uid: null,
        members: [
          {
            uid: currentUser.uid,
            chat_uid: chatUid,
            username: currentUser.username,
            avatar_uid: currentUser.avatar_uid,
            joined_at: new Date(),
          },
        ],
        characters: [],
        last_message: null,
      };

      context.client.setQueryData<Chat[]>([CHATS_QUERY_KEY], (old) =>
        old ? [...old, optimisticResult] : [optimisticResult],
      );

      return optimisticResult;
    },

    onError: (_, __, onMutateResult, context) =>
      context.client.setQueryData<Chat[]>(
        [CHATS_QUERY_KEY],
        (old) =>
          old?.filter((character) => character.uid !== onMutateResult?.uid) ||
          [],
      ),

    onSuccess: (result, _, onMutateResult, context) => {
      if (result.error) {
        context.client.setQueryData<Chat[]>(
          [CHATS_QUERY_KEY],
          (old) =>
            old?.filter((character) => character.uid !== onMutateResult.uid) ||
            [],
        );

        throw result.data;
      }

      context.client.setQueryData<Chat[]>(
        [CHATS_QUERY_KEY],
        (old) =>
          old?.map((character) =>
            character.uid === onMutateResult.uid ? result.data : character,
          ) || [result.data],
      );
    },
  });

export const useUpdateChatMutation = () =>
  useMutation({
    mutationFn: async ({
      uid,
      name,
      avatarChange,
    }: {
      uid: string;
      name: string;
      avatarChange: FileChange;
    }) => {
      const avatarUid = await resolveFileUid(
        FILE_SCOPES.CHAT_AVATAR,
        avatarChange,
      );

      return api.chats.update(uid, {
        name,
        ...(avatarUid !== undefined ? { avatar_uid: avatarUid } : {}),
      });
    },

    onMutate: async ({ uid, name }, context) => {
      await context.client.cancelQueries({ queryKey: [CHATS_QUERY_KEY] });

      const previousChats =
        context.client.getQueryData<Chat[]>([CHATS_QUERY_KEY]) || [];

      context.client.setQueryData<Chat[]>(
        [CHATS_QUERY_KEY],
        (old) =>
          old?.map((chat) => (chat.uid === uid ? { ...chat, name } : chat)) ||
          [],
      );

      return previousChats;
    },

    onError: (_, __, onMutateResult, context) =>
      context.client.setQueryData<Chat[]>(
        [CHATS_QUERY_KEY],
        onMutateResult || [],
      ),

    onSuccess: (result, { uid }, onMutateResult, context) => {
      if (result.error) {
        context.client.setQueryData<Chat[]>(
          [CHATS_QUERY_KEY],
          onMutateResult || [],
        );

        throw result.data;
      }

      context.client.setQueryData<Chat[]>(
        [CHATS_QUERY_KEY],
        (old) =>
          old?.map((chat) =>
            chat.uid === uid ? { ...chat, ...result.data } : chat,
          ) || [],
      );
    },
  });

export const useDeleteChatMutation = () =>
  useMutation({
    mutationFn: ({ uid }: { uid: string }) => api.chats.remove(uid),

    onMutate: async ({ uid }, context) => {
      await context.client.cancelQueries({ queryKey: [CHATS_QUERY_KEY] });

      const previousChats =
        context.client.getQueryData<Chat[]>([CHATS_QUERY_KEY]) || [];

      context.client.setQueryData<Chat[]>(
        [CHATS_QUERY_KEY],
        (old) => old?.filter((character) => character.uid !== uid) || [],
      );

      return previousChats;
    },

    onError: (_, __, onMutateResult, context) =>
      context.client.setQueryData<Chat[]>(
        [CHATS_QUERY_KEY],
        onMutateResult || [],
      ),

    onSuccess: (result, __, onMutateResult, context) => {
      if (result.error) {
        context.client.setQueryData<Chat[]>(
          [CHATS_QUERY_KEY],
          onMutateResult || [],
        );

        throw result.data;
      }
    },
  });

export const useSendMessageMutation = () =>
  useMutation({
    mutationFn: async ({
      chatUid,
      payload,
    }: {
      chatUid: string;
      payload: SendMessageDto;
    }) => {
      const response = await api.messages.send(chatUid, payload);

      if (response.error) {
        throw response.data;
      }

      return response.data;
    },

    onSuccess: (message, { chatUid }, _, context) => {
      const messagesQueryKey = getMessagesQueryKey(chatUid);

      const hasMessages =
        context.client.getQueryData(messagesQueryKey) !== undefined;

      if (hasMessages) {
        context.client.setQueryData<InfiniteData<MessagesPageDto>>(
          messagesQueryKey,
          (old) => {
            if (!old) {
              return old;
            }

            const exists = old.pages.some((page) =>
              page.messages.some((item) => item.uid === message.uid),
            );

            const [firstPage, ...rest] = old.pages;

            if (exists || !firstPage) {
              return old;
            }

            return {
              ...old,
              pages: [
                {
                  ...firstPage,
                  messages: [...firstPage.messages, message],
                },
                ...rest,
              ],
            };
          },
        );
      } else {
        void context.client.invalidateQueries({
          queryKey: messagesQueryKey,
        });
      }

      context.client.setQueryData<Chat[]>([CHATS_QUERY_KEY], (old) =>
        old?.map((chat) =>
          chat.uid === chatUid ? { ...chat, last_message: message } : chat,
        ),
      );
    },
  });
