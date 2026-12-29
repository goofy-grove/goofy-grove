export type PortraitCardProps = {
  name: string;
  description: string;
  avatarUid?: string | null;
  className?: string;
  onClick?: () => void;
  onOpenAction: (button: HTMLButtonElement) => void;
};
