import { useTranslation } from 'react-i18next';

import { ChatPageStateLayout } from '@pages/chats/ui/chat-page-state-layout';

import { Alert, Button } from '@shared/ui';

import type { ChatPageErrorProps } from './types';

import './styles.scss';

export const ChatPageError = ({
  message,
  onRetry,
  onBack,
}: ChatPageErrorProps) => {
  const { t } = useTranslation();

  return (
    <ChatPageStateLayout>
      <div className="chat-page-error">
        <Alert type="error" message={message} />

        <div className="chat-page-error__actions">
          <Button onClick={onRetry}>{t('chat.retry')}</Button>

          <Button variant="ghost" onClick={onBack}>
            {t('common.back')}
          </Button>
        </div>
      </div>
    </ChatPageStateLayout>
  );
};
