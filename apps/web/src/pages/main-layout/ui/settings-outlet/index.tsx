import { CharacterSettings } from '@pages/main-layout/ui/character-settings';

import type { SettingsOutletProps } from './types';

export const SettingsOutlet = ({ target }: SettingsOutletProps) => (
  <CharacterSettings
    key={target.mode === 'edit' ? 'edit:' + target.uid : 'create'}
    target={target}
  />
);
