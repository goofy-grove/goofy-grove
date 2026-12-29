import { IconPencil, IconTrash } from '@tabler/icons-react';
import { useNavigate } from '@tanstack/react-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useDeleteCharacterMutation } from '@entities/character';

import { useItemMenu } from '@shared/lib';

import type { MenuItem } from '@goofy-grove/ui';

export const useCharacterActions = () => {
  const { t } = useTranslation();
  const [pendingDeleteUid, setPendingDeleteUid] = useState<string | null>(null);
  const deleteCharacter = useDeleteCharacterMutation();
  const navigate = useNavigate();
  const { target, toggleMenu, closeMenu } = useItemMenu<string>();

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
      onClick: () => target && handleEdit(target.value),
    },
    {
      id: 'delete',
      title: t('character.actions.delete'),
      Icon: <IconTrash size={17} />,
      color: 'error',
      onClick: () => target && handleDelete(target.value),
    },
  ];

  return {
    actions,
    menuTrigger: target?.trigger,
    toggleMenu,
    closeMenu,
    pendingDeleteUid,
    deleteCharacter,

    handleCancelDelete,
    handleConfirmDelete,
    handleEdit,
  };
};
