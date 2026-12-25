import type { ReactNode } from 'react';

export type PortraitCardProps = {
  name: string;
  description: string;
  avatarUid?: string | null;
  className?: string;
  actions?: ReactNode;
  footer?: ReactNode;
  onClick?: () => void;
};
