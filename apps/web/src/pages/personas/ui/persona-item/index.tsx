import { type FC } from 'react';

import { PortraitCard } from '@shared/ui';

import type { PersonaItemProps } from './types';

export const PersonaItem: FC<PersonaItemProps> = ({
  onClick,
  onOpenAction,
  ...portrait
}) => (
  <PortraitCard
    avatarProps={{ fileUid: portrait.avatarUid }}
    className="persona-item"
    name={portrait.name}
    description={portrait.description}
    onClick={() => onClick?.(portrait.uid)}
    onOpenAction={(button) => onOpenAction(portrait.uid, button)}
  />
);
