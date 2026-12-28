import { Button } from '@goofy-grove/ui';
import { IconLeaf, IconRefresh } from '@tabler/icons-react';
import { useTranslation } from 'react-i18next';

import type { ChatHistoryStatusProps } from './types';
import type { FC } from 'react';

import './styles.scss';

export const ChatHistoryStatus: FC<ChatHistoryStatusProps> = ({
  isLoading,
  isError,
  hasOlder,
  onLoadOlder,
  onRetry,
}) => {
  const { t } = useTranslation('translation', { keyPrefix: 'chat' });

  return (
    <div className="chat-history-status">
      {isLoading ? (
        <span role="status" className="chat-history-status__loader">
          <IconLeaf size={18} />

          {t('loading')}
        </span>
      ) : isError ? (
        <span role="alert" className="chat-history-status__error">
          {t('history_error')}

          <Button
            size="compact"
            variant="ghost"
            type="button"
            onClick={onRetry}
          >
            <IconRefresh size={16} />

            {t('retry')}
          </Button>
        </span>
      ) : hasOlder ? (
        <Button
          size="compact"
          variant="ghost"
          type="button"
          onClick={onLoadOlder}
        >
          {t('load_older')}
        </Button>
      ) : (
        <div className="chat-scene-divider">
          <IconLeaf size={15} />

          <span>{t('scene')}</span>
        </div>
      )}
    </div>
  );
};
