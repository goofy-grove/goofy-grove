import type { ReactNode } from 'react';

export type NavigationScreen = {
  key: string;
  title: string;
  parentTitle?: string;
  action?: ReactNode;
  body: ReactNode;
  footer?: ReactNode;
};

type BaseProps = {
  isOpen: boolean;
  title: string;
  subtitle?: string;
  screen: NavigationScreen;
  onBack?: () => void;
  onClose: () => void;
};

type SingleProps = {
  layout: 'single';
  navigation?: never;
  hubHeader?: never;
  navigationFooter?: never;
  isHub?: never;
};

type SectionsProps = {
  layout: 'sections';
  navigation: ReactNode;
  hubHeader?: ReactNode;
  navigationFooter?: ReactNode;
  isHub: boolean;
};

export type AdaptiveNavigationProps = BaseProps & (SingleProps | SectionsProps);
