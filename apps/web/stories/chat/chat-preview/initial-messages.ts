import type { ChatMessageData } from '@pages/chats/model';

import { CHAT_PAGE_SIZE } from '@entities/chat';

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
    default:
      return sceneMessages;
  }
};
