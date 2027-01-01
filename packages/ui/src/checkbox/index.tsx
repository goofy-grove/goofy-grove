import { IconCheck } from '@tabler/icons-react';

import type { CheckboxProps } from './types';

import './styles.scss';

export const Checkbox = ({ className, onChange, ...props }: CheckboxProps) => (
  <span className="checkbox">
    <input
      {...props}
      type="checkbox"
      className={['checkbox__input', className].filter(Boolean).join(' ')}
      onChange={onChange && ((event) => onChange(event.currentTarget.checked))}
    />
    <IconCheck className="checkbox__icon" size={18} stroke={2.5} />
  </span>
);
