import type { AvatarDisplayProps } from '@shared/ui/file-avatar';

import type { PropsWithChildren } from 'react';

export type FormProps = PropsWithChildren<{
  externalActionsId?: string;
  isPending?: boolean;
  isSubmitDisabled?: boolean;

  errorMessage?: string;
  submitLabel?: string;
  headingText?: string;
  headingHint?: string;

  avatarProps?: AvatarDisplayProps;

  onSubmit?: () => void;
  onCancel?: () => void;
  onPortraitChange?: (file: File) => void;
  onPortraitRemove?: () => void;
  onPortraitReset?: () => void;
}>;
