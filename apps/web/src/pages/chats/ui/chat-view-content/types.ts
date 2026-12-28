import type { ChatViewData } from '@pages/chats/model';

export type ChatViewContentProps = {
  uid: string;
  viewData: ChatViewData;
  onBack: () => void;
};
