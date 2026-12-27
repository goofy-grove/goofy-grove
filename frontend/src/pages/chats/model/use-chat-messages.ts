import { useMemo } from 'react';

import { toChatMessage, toSendMessage } from './adapters';
import { useSendMessageMutation } from './mutations';
import { useMessagesQuery } from './query';

import type { ChatAdapterContext, ChatMessageData, ChatPersona } from './types';
import type { JSONContent } from '@tiptap/react';

export const useChatMessages = (
  chatUid: string,
  messageContext: ChatAdapterContext,
) => {
  const sendMessage = useSendMessageMutation();
  const messagesQuery = useMessagesQuery(chatUid);

  const send = async (content: JSONContent, author: ChatPersona) => {
    await sendMessage.mutateAsync({
      chatUid,
      payload: toSendMessage(content, { kind: 'persona', uid: author.id }),
    });
  };

  const messages = useMemo<ChatMessageData[]>(
    () =>
      (messagesQuery.data?.pages ?? [])
        .slice()
        .reverse()
        .flatMap((page) =>
          page.messages.map((message) => ({
            createdAt: message.created_at,
            message: toChatMessage(message, messageContext),
          })),
        )
        .sort(
          (left, right) =>
            left.createdAt.getTime() - right.createdAt.getTime() ||
            left.message.id.localeCompare(right.message.id),
        )
        .map(({ message }) => message),
    [messagesQuery.data, messageContext],
  );

  return {
    messages,
    send,
    isLoading: messagesQuery.isLoading,
    isError: messagesQuery.isError,
    hasData: messagesQuery.data !== undefined,
    error: messagesQuery.error,
    refetch: messagesQuery.refetch,
    hasOlder: messagesQuery.hasNextPage,
    loadOlder: async () => {
      await messagesQuery.fetchNextPage();
    },
  };
};
