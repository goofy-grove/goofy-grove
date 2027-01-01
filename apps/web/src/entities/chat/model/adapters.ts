import type { Chat } from '@shared/api';

import { INLINE_TEXT_CONTAINERS } from './constants';

import type { ChatMenuTarget, MessageNode } from './types';

const extractNodeText = (node: MessageNode): string => {
  if (node.type === 'text') {
    return node.text ?? '';
  }

  if (node.type === 'hardBreak') {
    return ' ';
  }

  if (!node.content?.length) {
    return '';
  }

  const separator = INLINE_TEXT_CONTAINERS.has(node.type ?? '') ? '' : ' ';

  return node.content.map(extractNodeText).join(separator);
};

const normalizeText = (value: string) => value.replace(/\s+/g, ' ').trim();

const messageContentToPlainText = (value: string) => {
  try {
    const parsed: unknown = JSON.parse(value);

    if (
      typeof parsed !== 'object' ||
      parsed === null ||
      !('type' in parsed) ||
      parsed.type !== 'doc'
    ) {
      throw new Error('Not a rich-text document');
    }

    return normalizeText(extractNodeText(parsed as MessageNode));
  } catch {
    return normalizeText(value);
  }
};

export const toChatMenuTarget = (chat: Chat): ChatMenuTarget => ({
  uid: chat.uid,
  title: chat.name,
  avatarUid: chat.avatar_uid,
  lastMessage: chat.last_message
    ? {
        author: chat.last_message.author?.name ?? null,
        text: messageContentToPlainText(chat.last_message.content),
      }
    : undefined,
});
