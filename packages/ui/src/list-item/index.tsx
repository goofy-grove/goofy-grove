import type { ListItemProps } from './types';

import './styles.scss';

export const ListItem = ({
  children,
  leftIcon,
  rightIcon,
  indicator,
  className,
  onClick,
  disabled,
}: ListItemProps) => {
  const classes = ['list-item', className].filter(Boolean).join(' ');

  const content = (
    <>
      {leftIcon != null && <span className="list-item__icon">{leftIcon}</span>}
      <span className="list-item__content">{children}</span>
      {indicator != null && (
        <span className="list-item__indicator">{indicator}</span>
      )}
      {rightIcon != null && (
        <span className="list-item__icon">{rightIcon}</span>
      )}
    </>
  );

  return onClick ? (
    <button
      className={classes}
      type="button"
      onClick={onClick}
      disabled={disabled}
    >
      {content}
    </button>
  ) : (
    <div className={classes}>{content}</div>
  );
};
