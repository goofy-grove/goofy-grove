import { type FC } from 'react';

import { PortraitCard } from '@shared/ui';

import type { CharacterItemProps } from './types';

export const CharacterItem: FC<CharacterItemProps> = ({
  onClick,
  onOpenAction,
  ...portrait
}) => (
  <PortraitCard
    className="character-item"
    name={portrait.name}
    description={portrait.description}
    avatarUid={portrait.avatarUid}
    onClick={() => onClick?.(portrait.uid)}
    onOpenAction={(button) => onOpenAction(portrait.uid, button)}
  />
);
