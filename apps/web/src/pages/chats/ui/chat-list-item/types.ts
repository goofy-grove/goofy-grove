import type { ChatCharacter } from '@pages/chats/model';

import type { ChatMenuTarget } from '@entities/chat';

export type ChatListItemProps = ChatMenuTarget & {
  characters: Pick<ChatCharacter, 'id' | 'name' | 'previewUrl' | 'avatarUid'>[];
  activity?: { label: string; dateTime: string };
  generatingCharacterName?: string;

  onOpen?: (uid: string) => void;
  onActions?: (uid: string, button: HTMLButtonElement) => void;
};
