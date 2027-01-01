import { useDeleteCharacterMutation } from '@entities/character';

import type { Character } from '@shared/api';
import { useDeleteConfirmation } from '@shared/lib';

export const useCharacterDeletion = (
  items: readonly Character[] | undefined,
  onDeleted?: () => void,
) => {
  const { mutateAsync } = useDeleteCharacterMutation();

  const { handleDelete, ...confirmationProps } = useDeleteConfirmation(
    items,
    async (uid) => {
      await mutateAsync({ uid });
      onDeleted?.();
    },
  );

  return { handleDelete, confirmationProps };
};
