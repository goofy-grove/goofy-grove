import { useNavigate } from '@tanstack/react-router';
import { type FC } from 'react';
import { useTranslation } from 'react-i18next';

import {
  useCreatePersonaMutation,
  usePersonasQuery,
  useUpdatePersonaMutation,
} from '@pages/personas/model';
import { PersonaForm } from '@pages/personas/ui/persona-form';
import type { PersonaFormValues } from '@pages/personas/ui/persona-form/types';

import { getApiErrorMessage } from '@shared/api';
import { FormLayout } from '@shared/ui';

import type { PersonaFormPageProps } from './types';

export const PersonaFormPage: FC<PersonaFormPageProps> = ({ mode, uid }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data, isLoading } = usePersonasQuery();
  const createMutation = useCreatePersonaMutation();
  const updateMutation = useUpdatePersonaMutation();
  const isEditMode = mode === 'edit';
  const mutation = isEditMode ? updateMutation : createMutation;

  const handleBack = () => void navigate({ to: '/personas' });

  const handleSubmit = async (values: PersonaFormValues) => {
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

  const persona =
    mode === 'edit' ? data?.find((item) => item.uid === uid) : null;

  const isPageLoading = isEditMode && isLoading;
  const isNotFound = isEditMode && !persona;
  const canRenderForm = !isPageLoading && !isNotFound;

  return (
    <FormLayout
      className="persona-form-page"
      title={isEditMode ? t('persona.edit_title') : t('persona.create_title')}
      intro={t('forms.persona_intro')}
      backLabel={t('common.back')}
      onBack={handleBack}
      backDisabled={mutation.isPending}
      isLoading={isPageLoading}
      notFound={isNotFound}
      notFoundMessage={isNotFound ? t('persona.not_found') : undefined}
    >
      {canRenderForm && (
        <PersonaForm
          key={isEditMode ? persona!.uid : 'create'}
          initialValues={{
            name: persona?.name ?? '',
            description: persona?.description ?? '',
          }}
          avatarUid={persona?.avatar_uid || undefined}
          isPending={mutation.isPending}
          errorMessage={
            mutation.isError ? getApiErrorMessage(mutation.error, t) : undefined
          }
          submitLabel={
            isEditMode ? t('forms.save_changes') : t('persona.create_title')
          }
          onSubmit={handleSubmit}
          onCancel={handleBack}
        />
      )}
    </FormLayout>
  );
};
