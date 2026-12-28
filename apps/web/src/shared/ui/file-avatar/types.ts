import type { AvatarProps } from '@goofy-grove/ui';

export type FileAvatarProps = Omit<AvatarProps, 'src'> & {
  fileUid?: string | null;
  previewUrl?: string | null;
};
