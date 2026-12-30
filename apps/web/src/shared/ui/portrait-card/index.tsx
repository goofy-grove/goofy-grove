import { Button, Text } from '@goofy-grove/ui';
import { IconDots } from '@tabler/icons-react';
import { type FC } from 'react';

import { FileAvatar } from '@shared/ui/file-avatar';

import type { PortraitCardProps } from './types';

import './styles.scss';

export const PortraitCard: FC<PortraitCardProps> = ({
  name,
  description,
  avatarProps,
  className,
  onClick,
  onOpenAction,
}) => (
  <article
    className={`portrait-card${className ? ` ${className}` : ''}`}
    onClick={onClick}
  >
    <FileAvatar
      fallbackName={avatarProps.fallback === undefined ? name : undefined}
      {...avatarProps}
      className="portrait-card__avatar"
      size="fluid"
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
