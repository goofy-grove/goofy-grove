import type { AvatarChange } from '@features/avatar-change';

export type ChatFormValues = {
  name: string;
  avatarChange: AvatarChange;
};

export type ChatFormProps = {
  initialValues: Pick<ChatFormValues, 'name'>;
  isPending: boolean;
  submitLabel: string;
  errorMessage?: string;
  avatarUid?: string;

  onCancel: () => void;
  onSubmit: (values: ChatFormValues) => void;
};
