import { Button, IconLoader, Text } from '@goofy-grove/ui';
import { useNavigate } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';

import { useChatViewData } from '@pages/chats/model';
import { ChatPageError } from '@pages/chats/ui/chat-page-error';
import { ChatPageStateLayout } from '@pages/chats/ui/chat-page-state-layout';
import { ChatViewContent } from '@pages/chats/ui/chat-view-content';

import { getApiErrorMessage } from '@shared/lib';

import type { ChatViewPageProps } from './types';

export const ChatViewPage = ({ uid }: ChatViewPageProps) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const viewData = useChatViewData(uid);

  const handleBack = () => void navigate({ to: '/chats' });

  if (viewData.isLoading) {
    return (
      <ChatPageStateLayout>
        <IconLoader size={64} isAnimated />
      </ChatPageStateLayout>
    );
  }

  if (viewData.isError) {
    return (
      <ChatPageError
        message={getApiErrorMessage(viewData.error, t)}
        onRetry={() => void viewData.refetch()}
        onBack={handleBack}
      />
    );
  }

  if (viewData.isNotFound) {
    return (
      <ChatPageStateLayout>
        <Text tag="h2">{t('chat.not_found')}</Text>

        <Button onClick={handleBack}>{t('common.back')}</Button>
      </ChatPageStateLayout>
    );
  }

  return <ChatViewContent uid={uid} viewData={viewData} onBack={handleBack} />;
};
