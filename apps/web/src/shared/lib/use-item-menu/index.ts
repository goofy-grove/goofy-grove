import { useState } from 'react';

import type { MenuEntity, MenuTarget } from './types';

export const useItemMenu = <T>() => {
  const [target, setTarget] = useState<MenuTarget<T> | null>(null);

  const toggleMenu = (value: T, trigger: Element) =>
    setTarget((current) =>
      current?.trigger === trigger ? null : { value, trigger },
    );

  const closeMenu = () => setTarget(null);

  return { target, toggleMenu, closeMenu };
};

export const useEntityMenu = <T extends MenuEntity>(
  items: readonly T[] = [],
) => {
  const { target, toggleMenu, closeMenu } = useItemMenu<string>();
  const selected = target && items.find((item) => item.uid === target.value);

  if (target && !selected) {
    closeMenu();
  }

  return { selected, menuTrigger: target?.trigger, toggleMenu, closeMenu };
};
