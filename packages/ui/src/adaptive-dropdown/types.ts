import type { DropdownProps } from '../dropdown/types';
import type { ReactNode } from 'react';

export type AdaptiveDropdownProps = Omit<DropdownProps, 'onHide'> & {
  sheetHeader?: ReactNode;
  sheetFooter?: ReactNode;
  closeTitle?: string;
  onClose: () => void;
};
