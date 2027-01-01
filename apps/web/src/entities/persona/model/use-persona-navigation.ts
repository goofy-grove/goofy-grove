import { useSettingsNavigation } from '@shared/lib';

import type { PersonaSettingsTarget } from './types';

export const usePersonaNavigation = () => {
  const navigation = useSettingsNavigation<PersonaSettingsTarget>();

  return {
    ...navigation,
    openCreate: () => navigation.open({ type: 'persona', mode: 'create' }),
    openEdit: (uid: string) =>
      navigation.open({ type: 'persona', mode: 'edit', uid }),
  };
};
