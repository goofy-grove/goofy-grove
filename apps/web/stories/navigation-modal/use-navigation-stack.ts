import { useState } from 'react';

export const useNavigationStack = <T>(defaultSection: T) => {
  const [stack, setStack] = useState<readonly T[]>([]);

  return {
    stack,
    isHub: stack.length === 0,
    current: stack.at(-1) ?? defaultSection,
    select: (section: T, ...children: T[]) => setStack([section, ...children]),
    push: (screen: T) => setStack((previous) => [...previous, screen]),
    replace: (screen: T) =>
      setStack((previous) => [...previous.slice(0, -1), screen]),
    back: () => setStack((previous) => previous.slice(0, -1)),
    reset: () => setStack([]),
  };
};
