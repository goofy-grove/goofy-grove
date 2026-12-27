import { CHAT_PAGE_SIZE, type ChatMessageData } from '@pages/chats/model';

import type { ChatSceneProps } from './types';

export const getInitialMessages = (
  state: ChatSceneProps['state'],
  history: ChatMessageData[],
  sceneMessages: ChatMessageData[],
): ChatMessageData[] => {
  switch (state) {
    case 'history':
    case 'history-error':
      return history.slice(-CHAT_PAGE_SIZE);
    case 'empty':
      return [];
    case 'generating':
      return sceneMessages.slice(0, 3);
    case 'failed':
      return [
        ...sceneMessages.slice(0, 1),
        { ...sceneMessages[1], status: 'failed' },
      ];
    default:
      return sceneMessages;
  }
};
