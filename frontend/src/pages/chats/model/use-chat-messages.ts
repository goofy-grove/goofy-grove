import { useMemo, useRef, useState } from 'react';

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
  const [isLoadingOlder, setIsLoadingOlder] = useState(false);
  const [isOlderError, setIsOlderError] = useState(false);
  const olderFetching = useRef(false);
  const olderFailed = useRef(false);

  const send = async (content: JSONContent, author: ChatPersona) => {
    await sendMessage.mutateAsync({
      chatUid,
      payload: toSendMessage(content, { kind: 'persona', uid: author.id }),
    });
  };

  const fetchOlder = async () => {
    if (olderFetching.current || !messagesQuery.hasNextPage) {
      return;
    }

    olderFetching.current = true;
    olderFailed.current = false;
    setIsLoadingOlder(true);
    setIsOlderError(false);

    try {
      await messagesQuery.fetchNextPage();
    } catch {
      olderFailed.current = true;
      setIsOlderError(true);
    } finally {
      olderFetching.current = false;
      setIsLoadingOlder(false);
    }
  };

  const loadOlder = async () => {
    if (olderFailed.current) {
      return;
    }

    await fetchOlder();
  };

  const retryLoadOlder = async () => {
    await fetchOlder();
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
    isLoadingOlder,
    isOlderError,
    loadOlder,
    retryLoadOlder,
  };
};
