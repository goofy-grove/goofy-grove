export type PersonaItemProps = {
  uid: string;
  name: string;
  description: string;
  avatarUid?: string | null;

  onOpenAction: (uid: string, button: HTMLButtonElement) => void;
};
