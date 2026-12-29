import type { DropdownProps } from '../dropdown/types';

export type AdaptiveDropdownProps = Omit<DropdownProps, 'onHide'> & {
  closeTitle?: string;
  onClose: () => void;
};
