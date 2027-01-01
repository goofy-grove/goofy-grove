import type { ComponentPropsWithRef } from 'react';

export type CheckboxProps = Omit<
  ComponentPropsWithRef<'input'>,
  'type' | 'onChange' | 'onInput' | 'children'
> & {
  onChange?: (checked: boolean) => void;
};
