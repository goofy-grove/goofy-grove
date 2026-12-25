import { useNavigate } from '@tanstack/react-router';
import { type FC } from 'react';
import { useTranslation } from 'react-i18next';

import {
  useCharactersQuery,
  useCreateCharacterMutation,
  useUpdateCharacterMutation,
} from '@pages/characters/model';
import { CharacterForm } from '@pages/characters/ui/character-form';
import type { CharacterFormValues } from '@pages/characters/ui/character-form/types';

import { getApiErrorMessage } from '@shared/api';
import { FormLayout } from '@shared/ui';

import type { CharacterFormPageProps } from './types';

export const CharacterFormPage: FC<CharacterFormPageProps> = ({
  mode,
  uid,
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data, isLoading } = useCharactersQuery();
  const createMutation = useCreateCharacterMutation();
  const updateMutation = useUpdateCharacterMutation();
  const isEditMode = mode === 'edit';
  const mutation = isEditMode ? updateMutation : createMutation;

  const handleBack = () => void navigate({ to: '/characters' });

  const handleSubmit = async (values: CharacterFormValues) => {
    if (isEditMode) {
      if (!uid) {
        return;
      }

      await updateMutation.mutateAsync({ uid, ...values });
    } else {
      await createMutation.mutateAsync(values);
    }

    handleBack();
  };

  const character =
    mode === 'edit' ? data?.find((item) => item.uid === uid) : null;

  const isPageLoading = isEditMode && isLoading;
  const isNotFound = isEditMode && !character;
  const canRenderForm = !isPageLoading && !isNotFound;

  return (
    <FormLayout
      className="character-form-page"
      title={
        isEditMode ? t('character.edit_title') : t('character.create_title')
      }
      intro={t('forms.character_intro')}
      backLabel={t('common.back')}
      onBack={handleBack}
      backDisabled={mutation.isPending}
      isLoading={isPageLoading}
      notFound={isNotFound}
      notFoundMessage={isNotFound ? t('character.not_found') : undefined}
    >
      {canRenderForm && (
        <CharacterForm
          key={isEditMode ? character!.uid : 'create'}
          initialValues={{
            name: character?.name ?? '',
            description: character?.description ?? '',
          }}
          avatarUid={character?.avatar_uid || undefined}
          isPending={mutation.isPending}
          errorMessage={
            mutation.isError ? getApiErrorMessage(mutation.error, t) : undefined
          }
          submitLabel={
            isEditMode ? t('forms.save_changes') : t('character.create_title')
          }
          onSubmit={handleSubmit}
          onCancel={handleBack}
        />
      )}
    </FormLayout>
  );
};
