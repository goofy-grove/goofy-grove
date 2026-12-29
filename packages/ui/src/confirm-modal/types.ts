import type { ButtonColor } from '../button/types';
import type { ReactNode } from 'react';

export type ConfirmModalProps = {
  isOpen: boolean;
  title?: ReactNode;
  children?: ReactNode;
  message: ReactNode;
  confirmLabel: ReactNode;
  cancelLabel: ReactNode;
  confirmColor?: ButtonColor;
  isPending?: boolean;
  errorMessage?: string;
  onConfirm: () => void;
  onCancel: () => void;
};
