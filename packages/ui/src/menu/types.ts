import type { AdaptiveDropdownProps } from '../adaptive-dropdown/types';
import type { ButtonProps } from '../button/types';
import type { ReactNode } from 'react';

export type MenuItem = Pick<ButtonProps, 'color' | 'disabled'> & {
  id: string;
  title: string;
  Icon?: ReactNode;
  onClick: () => void;
};

export type MenuProps = Omit<AdaptiveDropdownProps, 'children'> & {
  items: MenuItem[];
};
