import type { FileChange } from '@shared/lib';

import type { useChatDraft } from './use-chat-draft';

export type ChatFormValues = {
  name: string;
  avatarChange: FileChange;
};

export type ChatFormProps = {
  formId: string;
  draft: ReturnType<typeof useChatDraft>;
  initialValues: Pick<ChatFormValues, 'name'>;
  isPending: boolean;

  onSubmit: (values: ChatFormValues) => void;
};
