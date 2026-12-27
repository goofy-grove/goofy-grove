import { useMemo, useState } from 'react';
import { v7 } from 'uuid';

import { formatChatTime, toChatMessage, toSendMessage } from './adapters';
import { useSendMessageMutation } from './mutations';
import { useMessagesQuery } from './query';

import type {
  ChatAdapterContext,
  ChatMessageData,
  ChatPersona,
  OutgoingChatMessage,
} from './types';
import type { JSONContent } from '@tiptap/react';

export const useChatMessages = (
  chatUid: string,
  messageContext: ChatAdapterContext,
) => {
  const [localMessages, setLocalMessages] = useState<OutgoingChatMessage[]>([]);
  const sendMessage = useSendMessageMutation();
  const messagesQuery = useMessagesQuery(chatUid);

  const sendRequest = (message: OutgoingChatMessage) =>
    void sendMessage.mutateAsync({ chatUid, payload: message.payload }).then(
      () =>
        setLocalMessages((current) =>
          current.filter((item) => item.id !== message.id),
        ),
      () =>
        setLocalMessages((current) =>
          current.map((item) =>
            item.id === message.id ? { ...item, failed: true } : item,
          ),
        ),
    );

  const send = (content: JSONContent, author: ChatPersona) => {
    const createdAt = new Date();

    const message: OutgoingChatMessage = {
      id: v7(),
      createdAt,
      author,
      content,
      payload: toSendMessage(content, { kind: 'persona', uid: author.id }),
      failed: false,
    };

    setLocalMessages((current) => [...current, message]);
    sendRequest(message);
  };

  const retry = (messageId: string) => {
    const message = localMessages.find((item) => item.id === messageId);

    if (!message?.failed) {
      return;
    }

    setLocalMessages((current) =>
      current.map((item) =>
        item.id === messageId ? { ...item, failed: false } : item,
      ),
    );
    sendRequest({ ...message, failed: false });
  };

  const serverMessages = useMemo(
    () =>
      (messagesQuery.data?.pages ?? [])
        .slice()
        .reverse()
        .flatMap((page) =>
          page.messages.map((message) => ({
            createdAt: message.created_at,
            message: toChatMessage(message, messageContext),
          })),
        ),
    [messagesQuery.data, messageContext],
  );

  const pendingMessages = localMessages.map((item) => ({
    createdAt: item.createdAt,
    message: {
      id: item.id,
      author: item.author,
      content: item.content,
      time: formatChatTime(item.createdAt, messageContext.locale),
      ...(item.failed ? { status: 'failed' as const } : {}),
    },
  }));

  const messages: ChatMessageData[] = [...serverMessages, ...pendingMessages]
    .sort(
      (left, right) =>
        left.createdAt.getTime() - right.createdAt.getTime() ||
        left.message.id.localeCompare(right.message.id),
    )
    .map(({ message }) => message);

  return {
    messages,
    send,
    retry,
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
