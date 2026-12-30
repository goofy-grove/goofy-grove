import type { BadgeProps } from './types';

import './styles.scss';

export const Badge = ({
  color = 'primary',
  className,
  ...props
}: BadgeProps) => (
  <span
    {...props}
    className={`badge badge--${color}${className ? ` ${className}` : ''}`}
  />
);
