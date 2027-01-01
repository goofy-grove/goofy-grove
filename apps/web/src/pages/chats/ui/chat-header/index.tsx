import { Avatar, Button } from '@goofy-grove/ui';
import { IconArrowLeft, IconDots } from '@tabler/icons-react';
import { useTranslation } from 'react-i18next';

import { IconForest, useFileUrl } from '@shared/ui';

import type { ChatHeaderProps } from './types';
import type { FC } from 'react';

import './styles.scss';

export const ChatHeader: FC<ChatHeaderProps> = ({
  title,
  avatarUid,
  subtitle,
  onBack,
  onOptions,
}) => {
  const { t } = useTranslation();
  const avatarUrl = useFileUrl(avatarUid);

  return (
    <header className="chat-header">
      <Button
        variant="ghost"
        leftIcon={<IconArrowLeft size={22} />}
        title={t('common.back')}
        onClick={onBack}
      />

      <div className="chat-header__mark">
        <Avatar
          src={avatarUrl || undefined}
          fallback={<IconForest />}
          size="fluid"
        />
      </div>

      <div className="chat-header__title">
        <h1>{title}</h1>

        {subtitle && <p>{subtitle}</p>}
      </div>

      <Button
        variant="ghost"
        leftIcon={<IconDots size={22} />}
        aria-label={t('chat.options')}
        onClick={onOptions}
      />
    </header>
  );
};
