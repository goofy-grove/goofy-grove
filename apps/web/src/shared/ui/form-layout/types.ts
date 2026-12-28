import type { ReactNode } from 'react';

export type FormLayoutProps = {
  title: ReactNode;
  intro: ReactNode;
  backLabel: ReactNode;
  onBack: () => void;
  backDisabled?: boolean;
  isLoading?: boolean;
  notFound?: boolean;
  notFoundMessage?: ReactNode;
  className?: string;
  children?: ReactNode;
};
