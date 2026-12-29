import { type FC } from 'react';

import { PortraitCard } from '@shared/ui';

import type { CharacterItemProps } from './types';

export const CharacterItem: FC<CharacterItemProps> = ({
  uid,
  name,
  description,
  avatarUid,

  onClick,
  onOpenAction,
}) => (
  <PortraitCard
    className="character-item"
    name={name}
    description={description}
    avatarUid={avatarUid}
    onClick={() => onClick?.(uid)}
    onOpenAction={(button) => onOpenAction(uid, button)}
  />
);
