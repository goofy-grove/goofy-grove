import { useDeleteChatMutation } from '@entities/chat';

import { useDeleteConfirmation } from '@shared/lib';

export const useChatDeletion = <T extends { uid: string }>(
  items: readonly T[] | undefined,
  onDeleted?: () => void,
) => {
  const { mutateAsync } = useDeleteChatMutation();

  const { handleDelete, ...confirmationProps } = useDeleteConfirmation(
    items,
    async (uid) => {
      await mutateAsync({ uid });
      onDeleted?.();
    },
  );

  return { handleDelete, confirmationProps };
};
