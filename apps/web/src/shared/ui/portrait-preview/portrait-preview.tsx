import { FileAvatar } from '@shared/ui/file-avatar';
import { PortraitAvatar } from '@shared/ui/portrait-avatar';

import type { PortraitPreviewProps } from './types';

import './styles.scss';

export const PortraitPreview = ({
  name,
  description,
  avatarUid,
  previewUrl,
  fallback,
}: PortraitPreviewProps) => {
  const Avatar = fallback === undefined ? PortraitAvatar : FileAvatar;

  return (
    <div className="portrait-preview">
      <Avatar
        previewUrl={previewUrl}
        fallback={fallback}
        fileUid={avatarUid}
        alt={name}
        draggable={false}
      />
      <div className="portrait-preview__details">
        <div className="portrait-preview__name">{name}</div>
        {description && (
          <div className="portrait-preview__description">{description}</div>
        )}
      </div>
    </div>
  );
};
