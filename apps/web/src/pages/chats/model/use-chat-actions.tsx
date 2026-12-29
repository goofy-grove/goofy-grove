import { IconPencil, IconTrash } from '@tabler/icons-react';
import { useNavigate } from '@tanstack/react-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useDeleteChatMutation } from './mutations';

import type { MenuItem } from '@goofy-grove/ui';

export const useChatActions = (selectedUid?: string) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [deletePendingUid, setDeletePendingUid] = useState<string | null>(null);
  const isDeleteConfirmationOpen = Boolean(deletePendingUid);

  const { isPending: isRemovePending, mutateAsync: removeChat } =
    useDeleteChatMutation();

  const handleCloseDeleteConfirmation = () => setDeletePendingUid(null);

  const handleConfirmDeletion = async () => {
    if (!deletePendingUid) {
      return;
    }

    try {
      await removeChat({ uid: deletePendingUid });
    } finally {
      handleCloseDeleteConfirmation();
    }
  };

  const handleEdit = (uid: string) =>
    void navigate({ to: '/chats/$uid/edit', params: { uid } });

  const handleDelete = (uid: string) => setDeletePendingUid(uid);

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
    isDeleteConfirmationOpen,
    handleCloseDeleteConfirmation,
    handleConfirmDeletion,
    isRemovePending,
  };
};
