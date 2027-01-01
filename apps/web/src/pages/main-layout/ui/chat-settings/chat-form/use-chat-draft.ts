import { useState } from 'react';

import { useAvatarChange } from '@features/avatar-change';

export const useChatDraft = (avatarUid?: string) => {
  const [name, setName] = useState<string>();
  const portrait = useAvatarChange(avatarUid);

  return { name, setName, portrait };
};
