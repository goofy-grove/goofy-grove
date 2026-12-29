import type { ChatIdentity } from '@pages/chats/model';

export type IdentityAvatarProps = {
  identity: ChatIdentity | null;
  small?: boolean;
};
