import type { ChatMenuTarget } from '@entities/chat';

import type { Chat } from '@shared/api';
import type { DeleteConfirmationProps } from '@shared/lib';

export type ChatDeleteModalProps = DeleteConfirmationProps<
  Chat | ChatMenuTarget
>;
