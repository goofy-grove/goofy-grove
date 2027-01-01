import type { usePersonaDeletion } from '@features/persona-delete/model/use-persona-deletion';

export type PersonaDeleteModalProps = ReturnType<
  typeof usePersonaDeletion
>['confirmationProps'];
