import { useDeletePersonaMutation } from '@entities/persona';

import type { Persona } from '@shared/api';
import { useDeleteConfirmation } from '@shared/lib';

export const usePersonaDeletion = (
  items: readonly Persona[] | undefined,
  onDeleted?: () => void,
) => {
  const { mutateAsync } = useDeletePersonaMutation();

  const { handleDelete, ...confirmationProps } = useDeleteConfirmation(
    items,
    async (uid) => {
      await mutateAsync({ uid });
      onDeleted?.();
    },
  );

  return { handleDelete, confirmationProps };
};
