import { type FC } from 'react';

import { PortraitCard } from '@shared/ui';

import type { PersonaItemProps } from './types';

export const PersonaItem: FC<PersonaItemProps> = ({
  uid,
  name,
  description,
  avatarUid,
  onOpenAction,
}) => (
  <PortraitCard
    className="persona-item"
    name={name}
    description={description}
    avatarUid={avatarUid}
    onOpenAction={(button) => onOpenAction(uid, button)}
  />
);
