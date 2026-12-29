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
    className={`chat-avatar chat-avatar--${identity?.kind ?? 'deleted'} ${small ? 'chat-avatar--small' : ''}`}
    aria-hidden="true"
  >
    <FileAvatar
      fileUid={identity?.avatarUid}
      previewUrl={identity?.previewUrl}
      fallback={
        identity ? (
          identity.initials
        ) : (
          <IconUserQuestion size={22} stroke={1.5} aria-hidden="true" />
        )
      }
      alt=""
    />
  </span>
);
