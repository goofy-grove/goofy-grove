import type { ReactNode } from 'react';

export type BottomSheetProps = {
  isOpen: boolean;
  children: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
  onClose: () => void;
};

export type SheetDrag = {
  pointerId: number;
  startY: number;
  offset: number;
};
