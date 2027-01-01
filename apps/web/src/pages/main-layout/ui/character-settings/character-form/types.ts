import type { FileChange } from '@shared/lib';

import type { useCharacterDraft } from './use-character-draft';

export type CharacterFormValues = {
  name: string;
  description: string;
  avatarChange: FileChange;
};

export type CharacterFormProps = {
  formId: string;
  draft: ReturnType<typeof useCharacterDraft>;
  initialValues: Pick<CharacterFormValues, 'name' | 'description'>;
  isPending: boolean;

  onSubmit: (values: CharacterFormValues) => void;
};
