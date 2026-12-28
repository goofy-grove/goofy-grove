import { type FC } from 'react';

import { FileAvatar } from '@shared/ui/file-avatar';
import { Text } from '@shared/ui/text';

import type { PortraitCardProps } from './types';

import './styles.scss';

export const PortraitCard: FC<PortraitCardProps> = ({
  name,
  description,
  avatarUid,
  className,
  actions,
  footer,
  onClick,
}) => (
  <article
    className={`portrait-card${className ? ` ${className}` : ''}`}
    onClick={onClick}
  >
    <FileAvatar
      className="portrait-card__avatar"
      variant="unbordered"
      fileUid={avatarUid}
      alt={name}
    />

    <div className="portrait-card__info">
      <Text className="portrait-card__name" tag="h3">
        {name}
      </Text>

      <Text className="portrait-card__description">{description}</Text>
    </div>

    {actions && <div className="portrait-card__actions">{actions}</div>}

    {footer}
  </article>
);
