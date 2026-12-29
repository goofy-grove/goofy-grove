export type CharacterItemProps = {
  uid: string;
  name: string;
  description: string;
  avatarUid?: string | null;

  onOpenAction: (uid: string, button: HTMLButtonElement) => void;
  onClick?: (uid: string) => void;
};
