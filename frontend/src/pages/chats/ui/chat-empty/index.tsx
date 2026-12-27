import { IconTrees } from '@tabler/icons-react';
import { useTranslation } from 'react-i18next';

import type { FC } from 'react';

import './styles.scss';

export const ChatEmpty: FC = () => {
  const { t } = useTranslation('translation', { keyPrefix: 'chat' });

  return (
    <div className="chat-empty">
      <IconTrees size={54} stroke={1} />

      <h2>{t('empty_title')}</h2>

      <p>{t('empty_text')}</p>
    </div>
  );
};
