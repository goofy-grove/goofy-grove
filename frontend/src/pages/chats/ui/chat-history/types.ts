import type { ChatMessageData } from '@pages/chats/model';

import type { ReactNode } from 'react';

export type ChatHistoryProps = {
  messages: ChatMessageData[];
  renderMessage: (message: ChatMessageData) => ReactNode;
  pinnedMessageIds?: string[];
  footer?: ReactNode;
  empty?: ReactNode;
  top?: ReactNode;
  onReachStart?: () => void;
};
