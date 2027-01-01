import type { ChatMenuTarget } from '@entities/chat';

import type { Chat } from '@shared/api';

export type ChatDeleteModalProps = {
  deletionTarget?: Chat | ChatMenuTarget | null;
  deleteFailed?: boolean;
  isPending: boolean;
  handleConfirmDelete: () => Promise<void>;
  handleCancelDelete: () => void;
};
