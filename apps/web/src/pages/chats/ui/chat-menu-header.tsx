import { useTranslation } from 'react-i18next';

import type { ChatMenuTarget } from '@pages/chats/model';

import { IconForest, PortraitPreview } from '@shared/ui';

export const ChatMenuHeader = ({
  title,
  avatarUid,
  imageUrl,
  lastMessage,
}: ChatMenuTarget) => {
  const { t } = useTranslation();

  return (
    <PortraitPreview
      name={title}
      avatarUid={avatarUid}
      previewUrl={imageUrl}
      fallback={<IconForest />}
      description={
        lastMessage
          ? `${lastMessage.author}: ${lastMessage.text}`
          : t('chat.list.no_messages')
      }
    />
  );
};
