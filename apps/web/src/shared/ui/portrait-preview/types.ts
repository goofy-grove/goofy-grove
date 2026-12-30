import type { AvatarDisplayProps } from '@shared/ui/file-avatar';

export type Portrait = {
  uid: string;
  name: string;
  description: string;
  avatarUid?: string | null;
};

export type PortraitPreviewProps = Pick<Portrait, 'name' | 'description'> & {
  avatarProps: AvatarDisplayProps;
};
