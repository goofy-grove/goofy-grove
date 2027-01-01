import { useTranslation } from 'react-i18next';

import type { ChatMenuTarget } from '@entities/chat/model';

import { IconForest, PortraitPreview } from '@shared/ui';

export const ChatMenuHeader = ({
  title,
  avatarUid,
  imageUrl,
  lastMessage,
}: ChatMenuTarget) => {
  const { t } = useTranslation();
  const author = lastMessage?.author ?? t('chat.deleted_author');

  return (
    <PortraitPreview
      avatarProps={{
        fallback: <IconForest />,
        fileUid: avatarUid,
        previewUrl: imageUrl,
      }}
      name={title}
      description={
        lastMessage
          ? `${author}: ${lastMessage.text}`
          : t('chat.list.no_messages')
      }
    />
  );
};
