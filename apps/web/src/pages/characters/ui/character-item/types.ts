import type { Portrait } from '@shared/ui';

export type CharacterItemProps = Portrait & {
  onOpenAction: (uid: string, button: HTMLButtonElement) => void;
  onClick?: (uid: string) => void;
};
