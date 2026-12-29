import { IconPencil, IconTrash } from '@tabler/icons-react';
import { useNavigate } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';

import { useDeleteConfirmation } from '@shared/lib';

import { useDeleteChatMutation } from './mutations';

import type { ChatMenuTarget } from './types';
import type { MenuItem } from '@goofy-grove/ui';

export const useChatActions = (
  items: readonly ChatMenuTarget[] | undefined,
  selectedUid?: string,
) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { mutateAsync } = useDeleteChatMutation();

  const { handleDelete, ...confirmation } = useDeleteConfirmation(
    items,
    (uid) => mutateAsync({ uid }),
  );

  const handleEdit = (uid: string) =>
    void navigate({ to: '/chats/$uid/edit', params: { uid } });

  const actions: MenuItem[] = [
    {
      id: 'edit',
      title: t('chat.actions.edit'),
      Icon: <IconPencil size={17} />,
      onClick: () => selectedUid && handleEdit(selectedUid),
    },
    {
      id: 'delete',
      title: t('chat.actions.delete'),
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
