import { CharacterSettings } from '@pages/main-layout/ui/character-settings';
import { PersonaSettings } from '@pages/main-layout/ui/persona-settings';

import type { SettingsOutletProps } from './types';

export const SettingsOutlet = ({ target }: SettingsOutletProps) => {
  const key = target.mode === 'edit' ? 'edit:' + target.uid : 'create';

  return target.type === 'persona' ? (
    <PersonaSettings key={key} target={target} />
  ) : (
    <CharacterSettings key={key} target={target} />
  );
};
