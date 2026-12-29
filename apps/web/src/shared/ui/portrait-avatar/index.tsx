import { FileAvatar } from '@shared/ui/file-avatar';
import type { FileAvatarProps } from '@shared/ui/file-avatar/types';

import './styles.scss';

export const PortraitAvatar = ({ className, ...props }: FileAvatarProps) => (
  <FileAvatar
    {...props}
    className={`portrait-avatar${className ? ` ${className}` : ''}`}
  />
);
