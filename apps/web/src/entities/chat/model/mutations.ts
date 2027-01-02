import { useMutation, type InfiniteData } from '@tanstack/react-query';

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

    onSuccess: async (result, _, __, context) => {
      if (result.error) {
        throw result.data;
      }

      await context.client.cancelQueries({
        queryKey: [CHATS_QUERY_KEY],
        exact: true,
      });
      context.client.setQueryData<Chat[]>([CHATS_QUERY_KEY], (old) =>
        old?.some((chat) => chat.uid === result.data.uid)
          ? old.map((chat) =>
              chat.uid === result.data.uid ? { ...chat, ...result.data } : chat,
            )
          : old && [...old, result.data],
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

    onSuccess: async (result, _, __, context) => {
      if (result.error) {
        throw result.data;
      }

      await context.client.cancelQueries({
        queryKey: [CHATS_QUERY_KEY],
        exact: true,
      });
      context.client.setQueryData<Chat[]>([CHATS_QUERY_KEY], (old) =>
        old?.map((chat) =>
          chat.uid === result.data.uid ? { ...chat, ...result.data } : chat,
        ),
      );
    },
  });

export const useDeleteChatMutation = () =>
  useMutation({
    mutationFn: ({ uid }: { uid: string }) => api.chats.remove(uid),

    onSuccess: async (result, { uid }, __, context) => {
      if (result.error) {
        throw result.data;
      }

      await context.client.cancelQueries({
        queryKey: [CHATS_QUERY_KEY],
        exact: true,
      });
      context.client.setQueryData<Chat[]>([CHATS_QUERY_KEY], (old) =>
        old?.filter((chat) => chat.uid !== uid),
      );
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
