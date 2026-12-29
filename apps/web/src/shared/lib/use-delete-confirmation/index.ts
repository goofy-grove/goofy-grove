import { useState } from 'react';

import type { DeletionState, DeletionTarget } from './types';

export const useDeleteConfirmation = <T extends DeletionTarget>(
  items: readonly T[] | undefined,
  remove: (uid: string) => Promise<unknown>,
) => {
  const [request, setRequest] = useState<DeletionState<T> | null>(null);

  const deletionTarget =
    request &&
    (request.submitted ?? items?.find((item) => item.uid === request.uid));

  if (request && !deletionTarget) {
    setRequest(null);
  }

  const handleDelete = (uid: string) => setRequest({ uid });
  const handleCancelDelete = () => setRequest(null);

  const handleConfirmDelete = async () => {
    if (!deletionTarget || request?.submitted) {
      return;
    }

    const { uid } = deletionTarget;

    // NOTE: Keep the preview while the optimistic update removes the item from the list.
    setRequest({ uid, submitted: deletionTarget });

    try {
      await remove(uid);
      setRequest(null);
    } catch {
      setRequest({ uid, failed: true });
    }
  };

  return {
    deletionTarget,
    isPending: !!request?.submitted,
    deleteFailed: request?.failed,
    handleDelete,
    handleCancelDelete,
    handleConfirmDelete,
  };
};
