import { ConfirmModal } from '@goofy-grove/ui';
import { useTranslation } from 'react-i18next';

import { PortraitPreview } from '@shared/ui';

import type { PersonaDeleteModalProps } from './types';

export const PersonaDeleteModal = ({
  deletionTarget,
  deleteFailed,
  isPending,
  handleConfirmDelete,
  handleCancelDelete,
}: PersonaDeleteModalProps) => {
  const { t } = useTranslation();

  return (
    <ConfirmModal
      isOpen={!!deletionTarget}
      title={t('persona.confirm_delete')}
      message={t('common.irreversible_action')}
      confirmLabel={t('persona.actions.delete')}
      cancelLabel={t('common.cancel')}
      isPending={isPending}
      errorMessage={deleteFailed ? t('common.delete_failed') : undefined}
      onConfirm={handleConfirmDelete}
      onCancel={handleCancelDelete}
    >
      {deletionTarget && (
        <PortraitPreview
          avatarProps={{
            fileUid: deletionTarget.avatar_uid,
          }}
          name={deletionTarget.name}
          description={deletionTarget.description}
        />
      )}
    </ConfirmModal>
  );
};
