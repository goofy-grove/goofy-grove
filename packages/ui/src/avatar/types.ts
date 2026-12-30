import type { ComponentPropsWithoutRef, ReactNode } from 'react';

export type AvatarProps = Omit<ComponentPropsWithoutRef<'img'>, 'color'> & {
  fallbackName?: string;
  fallback?: ReactNode;
  color?: 'primary' | 'secondary';
  size?: 'small' | 'medium' | 'large' | 'fluid';
};
