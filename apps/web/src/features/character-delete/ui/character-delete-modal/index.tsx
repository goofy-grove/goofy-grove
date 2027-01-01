import { ConfirmModal } from '@goofy-grove/ui';
import { useTranslation } from 'react-i18next';

import { PortraitPreview } from '@shared/ui';

import type { CharacterDeleteModalProps } from './types';

export const CharacterDeleteModal = ({
  deletionTarget,
  deleteFailed,
  isPending,
  handleConfirmDelete,
  handleCancelDelete,
}: CharacterDeleteModalProps) => {
  const { t } = useTranslation();

  return (
    <ConfirmModal
      isOpen={!!deletionTarget}
      title={t('character.confirm_delete')}
      message={t('common.irreversible_action')}
      confirmLabel={t('character.actions.delete')}
      cancelLabel={t('common.cancel')}
      isPending={isPending}
      errorMessage={deleteFailed ? t('common.delete_failed') : undefined}
      onConfirm={handleConfirmDelete}
      onCancel={handleCancelDelete}
    >
      {deletionTarget && (
        <PortraitPreview
          avatarProps={{
            color: 'secondary',
            fileUid: deletionTarget.avatar_uid,
          }}
          name={deletionTarget.name}
          description={deletionTarget.description}
        />
      )}
    </ConfirmModal>
  );
};
