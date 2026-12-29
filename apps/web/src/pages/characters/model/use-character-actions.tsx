import { IconPencil, IconTrash } from '@tabler/icons-react';
import { useNavigate } from '@tanstack/react-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useDeleteCharacterMutation } from '@entities/character';

import type { MenuItem } from '@goofy-grove/ui';

export const useCharacterActions = (selectedUid?: string) => {
  const { t } = useTranslation();
  const [pendingDeleteUid, setPendingDeleteUid] = useState<string | null>(null);
  const deleteCharacter = useDeleteCharacterMutation();
  const navigate = useNavigate();

  const handleEdit = (uid: string) =>
    void navigate({ to: '/characters/$uid', params: { uid } });

  const handleDelete = (uid: string) => {
    setPendingDeleteUid(uid);
  };

  const handleCancelDelete = () => {
    setPendingDeleteUid(null);
  };

  const handleConfirmDelete = async () => {
    if (!pendingDeleteUid) {
      return;
    }

    try {
      await deleteCharacter.mutateAsync({ uid: pendingDeleteUid });
    } finally {
      setPendingDeleteUid(null);
    }
  };

  const actions: MenuItem[] = [
    {
      id: 'edit',
      title: t('character.actions.edit'),
      Icon: <IconPencil size={17} />,
      onClick: () => selectedUid && handleEdit(selectedUid),
    },
    {
      id: 'delete',
      title: t('character.actions.delete'),
      Icon: <IconTrash size={17} />,
      color: 'error',
      onClick: () => selectedUid && handleDelete(selectedUid),
    },
  ];

  return {
    actions,
    pendingDeleteUid,
    deleteCharacter,

    handleCancelDelete,
    handleConfirmDelete,
    handleEdit,
  };
};
