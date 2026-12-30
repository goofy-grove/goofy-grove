import type { AvatarDisplayProps } from '@shared/ui/file-avatar';

export type PortraitCardProps = {
  name: string;
  description: string;
  avatarProps: AvatarDisplayProps;
  className?: string;
  onClick?: () => void;
  onOpenAction: (button: HTMLButtonElement) => void;
};
