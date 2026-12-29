import type { FileAvatarProps } from '@shared/ui/file-avatar/types';

export type Portrait = {
  uid: string;
  name: string;
  description: string;
  avatarUid?: string | null;
};

export type PortraitPreviewProps = Omit<Portrait, 'uid'> &
  Pick<FileAvatarProps, 'previewUrl' | 'fallback'>;
