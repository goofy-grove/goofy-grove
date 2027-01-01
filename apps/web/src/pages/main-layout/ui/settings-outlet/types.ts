import type { CharacterSettingsTarget } from '@entities/character';
import type { PersonaSettingsTarget } from '@entities/persona';

export type SettingsOutletProps = {
  target: CharacterSettingsTarget | PersonaSettingsTarget;
};
