import type { SelectItem, SelectProps } from '../types';

export type SelectOptionsProps = Pick<SelectProps, 'items' | 'renderOption'> & {
  selectedItems: SelectItem[];
  onSelect: (value: string) => void;
};
