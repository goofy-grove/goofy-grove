import type { ReactNode } from 'react';

export type NavigationScreen = {
  key: string;
  title: string;
  parentTitle?: string;
  action?: ReactNode;
  body: ReactNode;
  footer?: ReactNode;
};

export type NavigationModalProps = {
  isOpen: boolean;
  title: string;
  subtitle?: string;
  navigation: ReactNode;
  hubHeader?: ReactNode;
  navigationFooter?: ReactNode;
  isHub: boolean;
  screen: NavigationScreen;
  onBack?: () => void;
  onClose: () => void;
};
