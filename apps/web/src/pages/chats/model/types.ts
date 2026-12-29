import type { Chat } from '@shared/api';

import type { JSONContent } from '@tiptap/react';

export type ChatAdapterContext = {
  currentUserUid: string;
  locale: string;
  ownerNames: Readonly<Record<string, string>>;
};

export type ChatIdentityPersona = {
  id: string;
  kind: 'persona';
  name: string;
  owner: string;
  own: boolean;
  initials: string;
  avatarUid?: string | null;
  previewUrl?: string;
};

export type ChatIdentityCharacter = {
  id: string;
  kind: 'character';
  name: string;
  initials: string;
  avatarUid?: string | null;
  previewUrl?: string;
  ownerId?: string;
  description?: string;
};

export type ChatIdentity = ChatIdentityPersona | ChatIdentityCharacter;

export type ChatMessagePresentationState = {
  edited?: boolean;
};

export type ChatMessageData = {
  id: string;
  author: ChatIdentity | null;
  removed?: boolean;
  content: JSONContent;
  time: string;
} & ChatMessagePresentationState;

export type ChatCharacter = Extract<ChatIdentity, { kind: 'character' }>;

export type ChatUser = { id: string; name: string };

export type ChatPersona = Extract<ChatIdentity, { kind: 'persona' }>;

export type LoadChatHistory = () => Promise<void>;

export type ChatViewData = {
  chat: Chat | null;
  title: string;
  avatarUid: string | null;
  users: ChatUser[];
  characters: ChatCharacter[];
  myPersonas: ChatPersona[];
  currentUserUid: string;
  messageContext: ChatAdapterContext;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  isNotFound: boolean;
  refetch: () => Promise<void>;
};

export type ChatMenuTarget = {
  uid: string;
  title: string;
  avatarUid?: string | null;
  imageUrl?: string;
  lastMessage?: { author: string | null; text: string };
};
