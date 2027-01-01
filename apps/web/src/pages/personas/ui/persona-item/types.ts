import type { Portrait } from '@shared/ui';

export type PersonaItemProps = Portrait & {
  onOpenAction: (uid: string, button: HTMLButtonElement) => void;
  onClick?: (uid: string) => void;
};
