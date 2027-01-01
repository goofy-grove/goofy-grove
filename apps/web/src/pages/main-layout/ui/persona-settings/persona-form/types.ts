import type { FileChange } from '@shared/lib';

import type { usePersonaDraft } from './use-persona-draft';

export type PersonaFormValues = {
  name: string;
  description: string;
  avatarChange: FileChange;
};

export type PersonaFormProps = {
  formId: string;
  draft: ReturnType<typeof usePersonaDraft>;
  initialValues: Pick<PersonaFormValues, 'name' | 'description'>;
  isPending: boolean;

  onSubmit: (values: PersonaFormValues) => void;
};
