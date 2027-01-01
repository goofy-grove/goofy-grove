import type { MouseEventHandler, PropsWithChildren, ReactNode } from 'react';

export type ListItemProps = PropsWithChildren<{
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  indicator?: ReactNode;
  className?: string;
}> &
  (
    | { onClick: MouseEventHandler<HTMLButtonElement>; disabled?: boolean }
    | { onClick?: never; disabled?: never }
  );
