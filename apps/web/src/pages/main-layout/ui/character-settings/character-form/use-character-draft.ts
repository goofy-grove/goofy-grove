import { useState } from 'react';

import { useAvatarChange } from '@features/avatar-change';

export const useCharacterDraft = (avatarUid?: string) => {
  const [name, setName] = useState<string>();
  const [description, setDescription] = useState<string>();
  const portrait = useAvatarChange(avatarUid);

  return { name, setName, description, setDescription, portrait };
};
