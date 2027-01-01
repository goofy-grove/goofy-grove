import { IconPencil, IconTrash } from '@tabler/icons-react';
import { useTranslation } from 'react-i18next';

import { usePersonaDeletion } from '@features/persona-delete';

import { usePersonaNavigation } from '@entities/persona';

import type { Persona } from '@shared/api';

import type { MenuItem } from '@goofy-grove/ui';

export const usePersonaActions = (
  items: readonly Persona[] | undefined,
  selectedUid?: string,
) => {
  const { t } = useTranslation();
  const { openEdit: handleEdit } = usePersonaNavigation();
  const { handleDelete, confirmationProps } = usePersonaDeletion(items);

  const actions: MenuItem[] = [
    {
      id: 'edit',
      title: t('persona.actions.edit'),
      Icon: <IconPencil size={17} />,
      onClick: () => selectedUid && handleEdit(selectedUid),
    },
    {
      id: 'delete',
      title: t('persona.actions.delete'),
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
