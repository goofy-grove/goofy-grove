import { Input } from '@goofy-grove/ui';
import { useTranslation } from 'react-i18next';

import { Form } from '@shared/ui/form';

import type { CharacterFormProps } from './types';
import type { FC } from 'react';

import './styles.scss';

export const CharacterForm: FC<CharacterFormProps> = ({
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
        color: 'secondary',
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
