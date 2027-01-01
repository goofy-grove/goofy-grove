import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { useAuth } from '@entities/auth';
import { useChatsQuery } from '@entities/chat';
import { usePersonasQuery } from '@entities/persona';

import { toChatCharacter, toChatPersona } from './adapters';

import type {
  ChatAdapterContext,
  ChatCharacter,
  ChatPersona,
  ChatUser,
  ChatViewData,
} from './types';

export const useChatViewData = (chatUid: string): ChatViewData => {
  const { user } = useAuth();
  const chatsQuery = useChatsQuery();
  const personasQuery = usePersonasQuery();
  const { i18n } = useTranslation();

  const chats = chatsQuery.data;
  const personas = personasQuery.data;
  const hasChats = chats !== undefined;
  const hasPersonas = personas !== undefined;
  const chat = chats?.find((item) => item.uid === chatUid) ?? null;
  const currentUserUid = user?.uid ?? '';

  const chatsLoadError =
    chatsQuery.isError && !hasChats ? chatsQuery.error : null;

  const personasLoadError =
    personasQuery.isError && !hasPersonas ? personasQuery.error : null;

  const messageContext = useMemo<ChatAdapterContext>(() => {
    const ownerNames = Object.fromEntries(
      (chat?.members ?? []).map((member) => [member.uid, member.username]),
    );

    return {
      currentUserUid,
      locale: i18n.language,
      ownerNames,
    };
  }, [chat?.members, currentUserUid, i18n.language]);

  const users: ChatUser[] = (chat?.members ?? []).map((member) => ({
    id: member.uid,
    name: member.username,
  }));

  const characters: ChatCharacter[] = (chat?.characters ?? []).map(
    toChatCharacter,
  );

  const myPersonas: ChatPersona[] = (personas ?? []).map((persona) =>
    toChatPersona(persona, messageContext),
  );

  return {
    chat,
    title: chat?.name ?? '',
    avatarUid: chat?.avatar_uid ?? null,
    users,
    characters,
    myPersonas,
    currentUserUid,
    messageContext,
    isLoading: chatsQuery.isLoading || personasQuery.isLoading,
    isError: Boolean(chatsLoadError || personasLoadError),
    error: chatsLoadError ?? personasLoadError,
    isNotFound:
      hasChats && !chatsQuery.isLoading && !chatsQuery.isError && chat === null,
    refetch: async () => {
      await Promise.all([chatsQuery.refetch(), personasQuery.refetch()]);
    },
  };
};
