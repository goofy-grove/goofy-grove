import { Button, Text } from '@goofy-grove/ui';
import { IconDots } from '@tabler/icons-react';
import { type FC } from 'react';

import { PortraitAvatar } from '@shared/ui/portrait-avatar';

import type { PortraitCardProps } from './types';

import './styles.scss';

export const PortraitCard: FC<PortraitCardProps> = ({
  name,
  description,
  avatarUid,
  className,
  onClick,
  onOpenAction,
}) => (
  <article
    className={`portrait-card${className ? ` ${className}` : ''}`}
    onClick={onClick}
  >
    <PortraitAvatar
      className="portrait-card__avatar"
      variant="unbordered"
      fileUid={avatarUid}
      alt={name}
    />

    <div className="portrait-card__info">
      <div className="portrait-card__header">
        <Text className="portrait-card__name" tag="h3">
          {name}
        </Text>

        <Button
          className="portrait-card__menu"
          variant="ghost"
          size="compact"
          leftIcon={<IconDots size={18} />}
          onClick={(event) => {
            event.stopPropagation();
            onOpenAction(event.currentTarget);
          }}
        />
      </div>

      <Text className="portrait-card__description">{description}</Text>
    </div>
  </article>
);
