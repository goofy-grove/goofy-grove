import { parseMessageContent, serializeMessageContent } from '@pages/chats/lib';

import { toChatMenuTarget } from '@entities/chat';

import type {
  Character,
  Chat,
  MessageDto,
  Persona,
  SendMessageDto,
} from '@shared/api';

import type {
  ChatAdapterContext,
  ChatCharacter,
  ChatIdentity,
  ChatMessageData,
  ChatPersona,
} from './types';
import type { JSONContent } from '@tiptap/react';

export const formatChatTime = (date: Date, locale: string) =>
  new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);

export const toChatCharacter = (character: Character): ChatCharacter => ({
  id: character.uid,
  kind: 'character',
  name: character.name,
  description: character.description,
  ownerId: character.creator_uid,
  avatarUid: character.avatar_uid,
});

export const toChatPersona = (
  persona: Persona,
  context: ChatAdapterContext,
): ChatPersona => ({
  id: persona.uid,
  kind: 'persona',
  name: persona.name,
  owner: context.ownerNames[persona.creator_uid] ?? persona.creator_uid,
  own: persona.creator_uid === context.currentUserUid,
  avatarUid: persona.avatar_uid,
});

const toChatIdentity = (
  author: MessageDto['author'],
  context: ChatAdapterContext,
): ChatIdentity | null => {
  if (author === null) {
    return null;
  }

  if (author.kind === 'persona') {
    return toChatPersona(author, context);
  }

  return toChatCharacter(author);
};

export const toChatMessage = (
  message: MessageDto,
  context: ChatAdapterContext,
): ChatMessageData => ({
  id: message.uid,
  author: toChatIdentity(message.author, context),
  content: parseMessageContent(message.is_removed ? '' : message.content),
  removed: message.is_removed,
  time: formatChatTime(message.created_at, context.locale),
});

export const toChatSummary = (chat: Chat) => ({
  ...toChatMenuTarget(chat),
  users: chat.members.map((user) => ({ id: user.uid, name: user.username })),
  characters: chat.characters.map(toChatCharacter),
});

export const toSendMessage = (
  content: JSONContent,
  author: SendMessageDto['author'],
  replyToUid: string | null = null,
): SendMessageDto => ({
  content: serializeMessageContent(content),
  author,
  reply_to_message_uid: replyToUid,
});
