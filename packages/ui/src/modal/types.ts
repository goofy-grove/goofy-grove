import type { PropsWithChildren, ReactNode } from 'react';

export type ModalProps = PropsWithChildren<{
  isOpen: boolean;
  title?: ReactNode;
  className?: string;
  fullscreen?: boolean;
  bodyLayout?: 'default' | 'custom';
  onEscape?: () => void;
  onClose?: () => void;
}>;
