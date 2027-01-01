import type { useCharacterDeletion } from '@features/character-delete/model/use-character-deletion';

export type CharacterDeleteModalProps = ReturnType<
  typeof useCharacterDeletion
>['confirmationProps'];
