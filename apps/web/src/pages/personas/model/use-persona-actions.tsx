import { IconPencil, IconTrash } from '@tabler/icons-react';
import { useNavigate } from '@tanstack/react-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useDeletePersonaMutation } from '@entities/persona';

import { useItemMenu } from '@shared/lib';

import type { MenuItem } from '@goofy-grove/ui';

export const usePersonaActions = () => {
  const { t } = useTranslation();
  const [pendingDeleteUid, setPendingDeleteUid] = useState<string | null>(null);
  const deletePersona = useDeletePersonaMutation();
  const navigate = useNavigate();
  const { target, toggleMenu, closeMenu } = useItemMenu<string>();

  const handleEdit = (uid: string) =>
    void navigate({ to: '/personas/$uid', params: { uid } });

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
      await deletePersona.mutateAsync({ uid: pendingDeleteUid });
    } finally {
      setPendingDeleteUid(null);
    }
  };

  const actions: MenuItem[] = [
    {
      id: 'edit',
      title: t('persona.actions.edit'),
      Icon: <IconPencil size={17} />,
      onClick: () => target && handleEdit(target.value),
    },
    {
      id: 'delete',
      title: t('persona.actions.delete'),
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
    deletePersona,

    handleCancelDelete,
    handleConfirmDelete,
  };
};
