import type { ReactNode } from 'react';

export type ActionSheetProps = {
  isOpen: boolean;
  children: ReactNode;
  closeTitle?: string;
  onClose: () => void;
};
