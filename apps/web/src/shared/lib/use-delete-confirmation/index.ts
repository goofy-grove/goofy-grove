import { useState } from 'react';

import type { DeleteMutation, DeletionTarget } from './types';

export type { DeleteConfirmationProps } from './types';

export const useDeleteConfirmation = <T extends DeletionTarget, TData, TError>(
  items: readonly T[] | undefined,
  mutation: DeleteMutation<TData, TError>,
  onDeleted?: () => void,
) => {
  const [targetUid, setTargetUid] = useState<string | null>(null);

  const deletionTarget =
    targetUid === null ? null : items?.find((item) => item.uid === targetUid);

  const handleDelete = (uid: string) => {
    mutation.reset();
    setTargetUid(uid);
  };

  const handleCancelDelete = () => setTargetUid(null);

  const handleConfirmDelete = async () => {
    if (!deletionTarget || mutation.isPending) {
      return;
    }

    try {
      await mutation.mutateAsync({ uid: deletionTarget.uid });
    } catch {
      return;
    }

    setTargetUid(null);
    onDeleted?.();
  };

  return {
    handleDelete,
    confirmationProps: {
      deletionTarget,
      isPending: mutation.isPending,
      deleteFailed: mutation.isError,
      handleCancelDelete,
      handleConfirmDelete,
    },
  };
};
