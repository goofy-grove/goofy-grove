import { IconPencil, IconTrash } from '@tabler/icons-react';
import { useNavigate } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';

import { useDeletePersonaMutation } from '@entities/persona';

import type { Persona } from '@shared/api';
import { useDeleteConfirmation } from '@shared/lib';

import type { MenuItem } from '@goofy-grove/ui';

export const usePersonaActions = (
  items: readonly Persona[] | undefined,
  selectedUid?: string,
) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { mutateAsync } = useDeletePersonaMutation();

  const { handleDelete, ...confirmation } = useDeleteConfirmation(
    items,
    (uid) => mutateAsync({ uid }),
  );

  const handleEdit = (uid: string) =>
    void navigate({ to: '/personas/$uid', params: { uid } });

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
    ...confirmation,
  };
};
