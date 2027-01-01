import { useSettingsNavigation } from '@shared/lib';

import type { ChatSettingsTarget } from './types';

export const useChatNavigation = () => {
  const navigation = useSettingsNavigation<ChatSettingsTarget>();

  return {
    ...navigation,
    openCreate: () => navigation.open({ type: 'chat', mode: 'create' }),
    openEdit: (uid: string) =>
      navigation.open({ type: 'chat', mode: 'edit', uid }),
  };
};
