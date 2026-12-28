import { createContext } from 'react';

import { DEFAULT_HOTKEYS } from './constants';

import type { HotkeysContextValue } from './types';

export const HotkeysContext = createContext<HotkeysContextValue>({
  definitions: DEFAULT_HOTKEYS,
  overrides: {},
});
