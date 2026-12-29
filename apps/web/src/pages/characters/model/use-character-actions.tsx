import { IconPencil, IconTrash } from '@tabler/icons-react';
import { useNavigate } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';

import { useDeleteCharacterMutation } from '@entities/character';

import type { Character } from '@shared/api';
import { useDeleteConfirmation } from '@shared/lib';

import type { MenuItem } from '@goofy-grove/ui';

export const useCharacterActions = (
  items: readonly Character[] | undefined,
  selectedUid?: string,
) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { mutateAsync } = useDeleteCharacterMutation();

  const { handleDelete, ...confirmation } = useDeleteConfirmation(
    items,
    (uid) => mutateAsync({ uid }),
  );

  const handleEdit = (uid: string) =>
    void navigate({ to: '/characters/$uid', params: { uid } });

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
    ...confirmation,
    handleEdit,
  };
};
