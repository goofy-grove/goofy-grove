import { IconUserQuestion } from '@tabler/icons-react';

import { FileAvatar } from '@shared/ui';

import type { IdentityAvatarProps } from './types';
import type { FC } from 'react';

import './styles.scss';

export const IdentityAvatar: FC<IdentityAvatarProps> = ({
  identity,
  small = false,
}) => (
  <span
    className={small ? 'chat-avatar chat-avatar--small' : 'chat-avatar'}
    aria-hidden="true"
  >
    <FileAvatar
      size="fluid"
      color={identity?.kind === 'character' ? 'secondary' : undefined}
      fileUid={identity?.avatarUid}
      previewUrl={identity?.previewUrl}
      fallbackName={identity?.name}
      fallback={<IconUserQuestion size={22} stroke={1.5} aria-hidden="true" />}
      alt=""
    />
  </span>
);
