import type { ChatCharacter, ChatMenuTarget } from '@pages/chats/model';

export type ChatListItemProps = ChatMenuTarget & {
  characters: Pick<
    ChatCharacter,
    'id' | 'name' | 'initials' | 'previewUrl' | 'avatarUid'
  >[];
  activity?: { label: string; dateTime: string };
  generatingCharacterName?: string;

  onOpen?: (uid: string) => void;
  onActions?: (uid: string, button: HTMLButtonElement) => void;
};
