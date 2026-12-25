import type { AvatarChange } from '@features/avatar-change';

export type CharacterFormValues = {
  name: string;
  description: string;
  avatarChange: AvatarChange;
};

export type CharacterFormProps = {
  initialValues: Pick<CharacterFormValues, 'name' | 'description'>;
  isPending: boolean;
  submitLabel: string;
  errorMessage?: string;
  avatarUid?: string;

  onCancel: () => void;
  onSubmit: (values: CharacterFormValues) => void;
};
