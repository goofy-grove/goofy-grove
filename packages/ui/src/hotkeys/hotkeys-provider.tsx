import { DEFAULT_HOTKEYS } from './constants';
import { HotkeysContext } from './context';

import type { HotkeysProviderProps } from './types';

export const HotkeysProvider = ({
  definitions = DEFAULT_HOTKEYS,
  overrides = {},
  children,
}: HotkeysProviderProps) => (
  <HotkeysContext.Provider value={{ definitions, overrides }}>
    {children}
  </HotkeysContext.Provider>
);
