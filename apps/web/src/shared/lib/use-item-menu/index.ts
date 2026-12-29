import { useState } from 'react';

import type { MenuTarget } from './types';

export const useItemMenu = <T>() => {
  const [target, setTarget] = useState<MenuTarget<T> | null>(null);

  const toggleMenu = (value: T, trigger: Element) =>
    setTarget((current) =>
      current?.trigger === trigger ? null : { value, trigger },
    );

  const closeMenu = () => setTarget(null);

  return { target, toggleMenu, closeMenu };
};
