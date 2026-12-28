import type { FileChange } from '@shared/lib';

export type ChatFormValues = {
  name: string;
  avatarChange: FileChange;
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
