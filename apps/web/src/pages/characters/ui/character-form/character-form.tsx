import { Input } from '@goofy-grove/ui';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useAvatarChange } from '@features/avatar-change';

import { Form } from '@shared/ui/form';

import type { CharacterFormProps } from './types';
import type { FC } from 'react';

import './styles.scss';

export const CharacterForm: FC<CharacterFormProps> = ({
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
        color: 'secondary',
        fallbackName: name,
        fileUid: resolvedAvatarUid,
        previewUrl: avatarPreviewUrl,
      }}
      isPending={isPending}
      errorMessage={errorMessage}
      submitLabel={submitLabel}
      headingText={t('forms.character_heading')}
      headingHint={t('forms.character_hint')}
      onSubmit={handleSubmit}
      onCancel={onCancel}
      onPortraitChange={selectFile}
      onPortraitRemove={canRemove ? remove : undefined}
      onPortraitReset={canReset ? reset : undefined}
    >
      <Input
        name="name"
        label={t('character.labels.name')}
        placeholder={t('forms.character_name')}
        disabled={isPending}
        value={name}
        onChange={setName}
      />

      <Input
        className="character-form__textarea"
        name="description"
        label={t('character.labels.description')}
        placeholder={t('forms.character_description')}
        hint={t('forms.description_hint')}
        multiline
        disabled={isPending}
        value={description}
        onChange={setDescription}
      />
    </Form>
  );
};
