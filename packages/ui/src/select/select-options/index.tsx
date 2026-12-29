import { IconCheck } from '@tabler/icons-react';

import type { SelectOptionsProps } from './types';

export const SelectOptions = ({
  items,
  selectedItems,
  renderOption,
  onSelect,
}: SelectOptionsProps) => (
  <div className="select__options">
    {items.map((item) => {
      const isSelected = selectedItems.some(
        (value) => value.value === item.value,
      );

      return (
        <button
          key={item.value}
          type="button"
          className={`select__option${isSelected ? ' select__option--selected' : ''}`}
          onClick={() => onSelect(item.value)}
        >
          <span>{renderOption?.(item) ?? item.label}</span>

          <IconCheck size={17} className="select__check" />
        </button>
      );
    })}
  </div>
);
