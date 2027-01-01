import { useSettingsNavigation } from '@shared/lib';

import type { CharacterSettingsTarget } from './types';

export const useCharacterNavigation = () => {
  const navigation = useSettingsNavigation<CharacterSettingsTarget>();

  return {
    ...navigation,
    openCreate: () => navigation.open({ type: 'character', mode: 'create' }),
    openEdit: (uid: string) =>
      navigation.open({ type: 'character', mode: 'edit', uid }),
  };
};
