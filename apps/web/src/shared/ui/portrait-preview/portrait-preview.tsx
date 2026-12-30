import { FileAvatar } from '@shared/ui/file-avatar';

import type { PortraitPreviewProps } from './types';

import './styles.scss';

export const PortraitPreview = ({
  name,
  description,
  avatarProps,
}: PortraitPreviewProps) => {
  return (
    <div className="portrait-preview">
      <FileAvatar
        fallbackName={avatarProps.fallback === undefined ? name : undefined}
        {...avatarProps}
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
