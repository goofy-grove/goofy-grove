import { Input } from '@goofy-grove/ui';
import { useTranslation } from 'react-i18next';

import { Form } from '@shared/ui/form';

import type { PersonaFormProps } from './types';
import type { FC } from 'react';

import './styles.scss';

export const PersonaForm: FC<PersonaFormProps> = ({
  draft,
  formId,
  initialValues,
  isPending,
  onSubmit,
}) => {
  const { t } = useTranslation();

  const {
    name = initialValues.name,
    description = initialValues.description,
    setName,
    setDescription,
    portrait,
  } = draft;

  const {
    avatarChange,
    avatarPreviewUrl,
    avatarUid: resolvedAvatarUid,
    canRemove,
    canReset,
    remove,
    reset,
    selectFile,
  } = portrait;

  const handleSubmit = () => {
    if (!isPending) {
      onSubmit({ name, description, avatarChange });
    }
  };

  return (
    <Form
      externalActionsId={formId}
      avatarProps={{
        color: 'primary',
        fallbackName: name,
        fileUid: resolvedAvatarUid,
        previewUrl: avatarPreviewUrl,
      }}
      isPending={isPending}
      onSubmit={handleSubmit}
      onPortraitChange={selectFile}
      onPortraitRemove={canRemove ? remove : undefined}
      onPortraitReset={canReset ? reset : undefined}
    >
      <Input
        name="name"
        label={t('persona.labels.name')}
        placeholder={t('forms.persona_name')}
        disabled={isPending}
        value={name}
        onChange={setName}
      />

      <Input
        className="persona-form__textarea"
        name="description"
        label={t('persona.labels.description')}
        placeholder={t('forms.persona_description')}
        hint={t('forms.description_hint')}
        multiline
        disabled={isPending}
        value={description}
        onChange={setDescription}
      />
    </Form>
  );
};
