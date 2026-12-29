import type { Portrait } from '@shared/ui';

export type PortraitStoryArgs = Portrait & {
  onOpenAction: (uid: string, button: HTMLButtonElement) => void;
  additionalPortraits?: Portrait[];
};
