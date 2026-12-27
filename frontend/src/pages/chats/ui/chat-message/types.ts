import type { ChatMessageData, RetryChatMessage } from '@pages/chats/model';

import type { JSONContent } from '@tiptap/react';

export type EditChatMessage = (id: string, content: JSONContent) => void;

export type ChatMessageEditing = {
  editing: boolean;
  disabled?: boolean;
  onStartEdit: (id: string) => void;
  onStopEdit: (id: string) => void;
  onSave: EditChatMessage;
};

export type ChatMessageProps = {
  message: ChatMessageData;
  onRetry?: RetryChatMessage;
  edit?: ChatMessageEditing;
};
