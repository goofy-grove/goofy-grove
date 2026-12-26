import { useTranslation } from 'react-i18next';

import { useAuth } from '@entities/auth';
import { usePersonasQuery } from '@entities/persona';

import { toChatCharacter, toChatPersona } from './adapters';
import { useChatsQuery } from './query';

import type {
  ChatAdapterContext,
  ChatCharacter,
  ChatPersona,
  ChatUser,
} from './types';

export const useChatViewData = (chatUid: string) => {
  const { user } = useAuth();

  const {
    data: chats,
    isLoading: isChatsLoading,
    isError: isChatsError,
  } = useChatsQuery();

  const {
    data: personas,
    isLoading: isPersonasLoading,
    isError: isPersonasError,
  } = usePersonasQuery();

  const { i18n } = useTranslation();

  const chat = chats?.find((item) => item.uid === chatUid) ?? null;
  const currentUserUid = user?.uid ?? '';

  const ownerNames: Record<string, string> = Object.fromEntries(
    (chat?.members ?? []).map((member) => [member.uid, member.username]),
  );

  const messageContext: ChatAdapterContext = {
    currentUserUid,
    locale: i18n.language,
    ownerNames,
  };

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
    isLoading: isChatsLoading || isPersonasLoading,
    isError: isChatsError || isPersonasError,
    isNotFound:
      !isChatsLoading && !isChatsError && chats !== undefined && chat === null,
  };
};
