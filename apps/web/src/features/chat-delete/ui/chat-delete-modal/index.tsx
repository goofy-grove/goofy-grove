import { ConfirmModal } from '@goofy-grove/ui';
import { useTranslation } from 'react-i18next';

import { ChatMenuHeader, toChatMenuTarget } from '@entities/chat';

import type { ChatDeleteModalProps } from './types';

const toMenuTarget = (target: ChatDeleteModalProps['deletionTarget']) => {
  if (!target) {
    return undefined;
  }

  return 'title' in target ? target : toChatMenuTarget(target);
};

export const ChatDeleteModal = ({
  deletionTarget,
  deleteFailed,
  isPending,
  handleConfirmDelete,
  handleCancelDelete,
}: ChatDeleteModalProps) => {
  const { t } = useTranslation();

  const target = toMenuTarget(deletionTarget);

  return (
    <ConfirmModal
      isOpen={!!deletionTarget}
      title={t('chat.confirm_delete')}
      message={t('common.irreversible_action')}
      confirmLabel={t('chat.actions.delete')}
      cancelLabel={t('common.cancel')}
      isPending={isPending}
      errorMessage={deleteFailed ? t('common.delete_failed') : undefined}
      onConfirm={handleConfirmDelete}
      onCancel={handleCancelDelete}
    >
      {target && <ChatMenuHeader {...target} />}
    </ConfirmModal>
  );
};
