import { IconChevronDown } from '@tabler/icons-react';
import { useState, type FC } from 'react';

import { AdaptiveDropdown } from '../adaptive-dropdown';

import { SelectOptions } from './select-options';

import type { SelectProps } from './types';

import './styles.scss';

export const Select: FC<SelectProps> = ({
  items,
  className,
  renderOption,
  renderValue,
  selected,
  multiselect,
  placeholder,
  closeTitle,
  onChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const selectedItems = items.filter((item) =>
    multiselect ? selected?.includes(item.value) : selected === item.value,
  );

  const handleSelect = (value: string) => {
    if (multiselect) {
      const values = selected ?? [];

      onChange?.(
        values.includes(value)
          ? values.filter((item) => item !== value)
          : [...values, value],
      );
    } else {
      onChange?.(value);
      setIsOpen(false);
    }
  };

  return (
    <div className={`select ${className ?? ''}`}>
      <AdaptiveDropdown
        isOpen={isOpen}
        matchTriggerWidth
        onShow={() => setIsOpen(true)}
        sheetHeader={placeholder}
        closeTitle={closeTitle}
        onClose={() => setIsOpen(false)}
        trigger={
          <button
            type="button"
            className={`select__trigger ${isOpen ? 'select__trigger--open' : ''}`}
          >
            <span
              className={
                selectedItems.length ? 'select__value' : 'select__placeholder'
              }
            >
              {selectedItems.length
                ? (renderValue?.(selectedItems) ??
                  selectedItems.map((item) => item.label).join(', '))
                : placeholder}
            </span>

            <IconChevronDown size={18} className="select__chevron" />
          </button>
        }
      >
        <SelectOptions
          items={items}
          selectedItems={selectedItems}
          renderOption={renderOption}
          onSelect={handleSelect}
        />
      </AdaptiveDropdown>
    </div>
  );
};
