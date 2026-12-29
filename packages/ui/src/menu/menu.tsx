import { AdaptiveDropdown } from '../adaptive-dropdown';
import { Button } from '../button';

import type { MenuProps } from './types';

import './styles.scss';

export const Menu = ({ items, onClose, ...props }: MenuProps) => (
  <AdaptiveDropdown {...props} onClose={onClose}>
    <div className="menu">
      {items.map(({ id, title, Icon, color, disabled, onClick }) => (
        <Button
          key={id}
          className="menu__item"
          variant="ghost"
          leftIcon={Icon}
          color={color}
          disabled={disabled}
          onClick={() => {
            onClose();
            onClick();
          }}
        >
          {title}
        </Button>
      ))}
    </div>
  </AdaptiveDropdown>
);
