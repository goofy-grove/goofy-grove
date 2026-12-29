import { type FC } from 'react';

import { PortraitCard } from '@shared/ui';

import type { PersonaItemProps } from './types';

export const PersonaItem: FC<PersonaItemProps> = ({
  onOpenAction,
  ...portrait
}) => (
  <PortraitCard
    className="persona-item"
    name={portrait.name}
    description={portrait.description}
    avatarUid={portrait.avatarUid}
    onOpenAction={(button) => onOpenAction(portrait.uid, button)}
  />
);
