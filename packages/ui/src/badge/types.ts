import type { ComponentPropsWithoutRef } from 'react';

export type BadgeProps = Omit<ComponentPropsWithoutRef<'span'>, 'color'> & {
  color?: 'primary' | 'secondary';
};
