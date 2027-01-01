import { IconPencil, IconTrash } from '@tabler/icons-react';
import { useTranslation } from 'react-i18next';

import { useChatDeletion } from '@features/chat-delete';

import { useChatNavigation, type ChatMenuTarget } from '@entities/chat';

import type { MenuItem } from '@goofy-grove/ui';

export const useChatActions = (
  items: readonly ChatMenuTarget[] | undefined,
  selectedUid?: string,
) => {
  const { t } = useTranslation();
  const { openEdit: handleEdit } = useChatNavigation();
  const { handleDelete, confirmationProps } = useChatDeletion(items);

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
    confirmationProps,
  };
};
