import type { AvatarProps } from '@goofy-grove/ui';

export type FileAvatarProps = Omit<AvatarProps, 'src'> & {
  fileUid?: string | null;
  previewUrl?: string | null;
};

export type AvatarDisplayProps = Pick<
  FileAvatarProps,
  'color' | 'fallbackName' | 'fallback' | 'fileUid' | 'previewUrl'
>;
