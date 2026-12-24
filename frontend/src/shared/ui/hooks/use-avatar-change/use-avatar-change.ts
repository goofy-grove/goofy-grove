import { useState } from 'react';

import { useObjectUrl } from '@shared/ui/hooks/use-object-url';

import type { AvatarChange } from './types';

export const useAvatarChange = (avatarUid?: string) => {
  const [avatarChange, setAvatarChange] = useState<AvatarChange>({
    type: 'keep',
  });

  const hasExistingAvatar = Boolean(avatarUid);
  const file = avatarChange.type === 'upload' ? avatarChange.file : undefined;
  const previewUrl = useObjectUrl(file);

  const selectFile = (nextFile: File) =>
    setAvatarChange({ type: 'upload', file: nextFile });

  const remove = () => {
    if (avatarChange.type !== 'keep' || !hasExistingAvatar) {
      return;
    }

    setAvatarChange({ type: 'remove' });
  };

  const reset = () => setAvatarChange({ type: 'keep' });

  return {
    avatarChange,
    avatarPreviewUrl: previewUrl,
    avatarUid: avatarChange.type === 'remove' ? undefined : avatarUid,
    canRemove: avatarChange.type === 'keep' && hasExistingAvatar,
    canReset: avatarChange.type !== 'keep',
    remove,
    reset,
    selectFile,
  };
};
