import type { CharacterSettingsTarget } from '@entities/character';
import type { ChatSettingsTarget } from '@entities/chat';
import type { PersonaSettingsTarget } from '@entities/persona';

export type SettingsOutletProps = {
  target: CharacterSettingsTarget | ChatSettingsTarget | PersonaSettingsTarget;
};
