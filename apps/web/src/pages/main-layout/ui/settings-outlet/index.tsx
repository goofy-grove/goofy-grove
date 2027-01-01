import { CharacterSettings } from '@pages/main-layout/ui/character-settings';
import { ChatSettings } from '@pages/main-layout/ui/chat-settings';
import { PersonaSettings } from '@pages/main-layout/ui/persona-settings';

import type { SettingsOutletProps } from './types';

export const SettingsOutlet = ({ target }: SettingsOutletProps) => {
  const key = target.mode === 'edit' ? 'edit:' + target.uid : 'create';

  switch (target.type) {
    case 'persona':
      return <PersonaSettings key={key} target={target} />;
    case 'chat':
      return <ChatSettings key={key} target={target} />;
    case 'character':
      return <CharacterSettings key={key} target={target} />;
  }
};
