import type { ChatUser } from '@pages/chats/model';

export type ChatHeaderProps = {
  title: string;
  avatarUid?: string;
  subtitle?: string;
  users: ChatUser[];
};
