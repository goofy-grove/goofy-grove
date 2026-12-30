import { Input } from '@goofy-grove/ui';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useAvatarChange } from '@features/avatar-change';

import { Form } from '@shared/ui/form';

import type { PersonaFormProps } from './types';
import type { FC } from 'react';

import './styles.scss';

export const PersonaForm: FC<PersonaFormProps> = ({
  initialValues,
  isPending,
  submitLabel,
  errorMessage,
  avatarUid,
  onSubmit,
  onCancel,
}) => {
  const { t } = useTranslation();
  const [name, setName] = useState(initialValues.name);
  const [description, setDescription] = useState(initialValues.description);

  const {
    avatarChange,
    avatarPreviewUrl,
    avatarUid: resolvedAvatarUid,
    canRemove,
    canReset,
    remove,
    reset,
    selectFile,
  } = useAvatarChange(avatarUid);

  const handleSubmit = () => {
    if (!isPending) {
      onSubmit({ name, description, avatarChange });
    }
  };

  return (
    <Form
      avatarProps={{
        fallbackName: name,
        fileUid: resolvedAvatarUid,
        previewUrl: avatarPreviewUrl,
      }}
      isPending={isPending}
      errorMessage={errorMessage}
      submitLabel={submitLabel}
      headingText={t('forms.persona_heading')}
      headingHint={t('forms.persona_hint')}
      onSubmit={handleSubmit}
      onCancel={onCancel}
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
