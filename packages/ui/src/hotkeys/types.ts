import type { ReactNode } from 'react';

export type HotkeyId = 'modal.close';

export type KeyCombo = {
  key: string;
  ctrl?: boolean;
  shift?: boolean;
  alt?: boolean;
  meta?: boolean;
};

export type HotkeyDefinition = {
  id: HotkeyId;
  combo: KeyCombo;
};

export type HotkeysMap = Record<HotkeyId, KeyCombo>;

export type HotkeysOverrides = Partial<Record<HotkeyId, KeyCombo>>;

export type HotkeysContextValue = {
  definitions: HotkeysMap;
  overrides: HotkeysOverrides;
};

export type HotkeysProviderProps = {
  definitions?: HotkeysMap;
  overrides?: HotkeysOverrides;
  children: ReactNode;
};

export type UseHotkeyOptions = {
  enabled?: boolean;
};
