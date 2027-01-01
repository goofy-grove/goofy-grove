import type { ComponentPropsWithoutRef } from 'react';

import './styles.scss';

export const List = ({
  className,
  ...props
}: ComponentPropsWithoutRef<'div'>) => (
  <div {...props} className={['list', className].filter(Boolean).join(' ')} />
);
