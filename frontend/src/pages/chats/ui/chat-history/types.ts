import type { ChatMessageData, LoadChatHistory } from '@pages/chats/model';

import type { ReactNode } from 'react';

export type ChatHistoryProps = {
  messages: ChatMessageData[];
  hasOlder?: boolean;
  loadOlder?: LoadChatHistory;
  renderMessage: (message: ChatMessageData) => ReactNode;
  pinnedMessageIds?: string[];
  footer?: ReactNode;
  empty?: ReactNode;
};
