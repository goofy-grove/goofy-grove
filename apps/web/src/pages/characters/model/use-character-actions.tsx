import { IconPencil, IconTrash } from '@tabler/icons-react';
import { useTranslation } from 'react-i18next';

import { useCharacterDeletion } from '@features/character-delete';

import { useCharacterNavigation } from '@entities/character';

import type { Character } from '@shared/api';

import type { MenuItem } from '@goofy-grove/ui';

export const useCharacterActions = (
  items: readonly Character[] | undefined,
  selectedUid?: string,
) => {
  const { t } = useTranslation();
  const { openEdit: handleEdit } = useCharacterNavigation();
  const { handleDelete, confirmationProps } = useCharacterDeletion(items);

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
    confirmationProps,
  };
};
