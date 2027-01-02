import type { UseMutationResult } from '@tanstack/react-query';

export type DeletionTarget = { uid: string };

export type DeleteMutation<TData, TError> = Pick<
  UseMutationResult<TData, TError, DeletionTarget>,
  'mutateAsync' | 'isPending' | 'isError' | 'reset'
>;

export type DeleteConfirmationProps<T extends DeletionTarget> = {
  deletionTarget?: T | null;
  deleteFailed?: boolean;
  isPending: boolean;
  handleConfirmDelete: () => Promise<void>;
  handleCancelDelete: () => void;
};
