import { Input } from '@goofy-grove/ui';
import { useTranslation } from 'react-i18next';

import { Form, IconForest } from '@shared/ui';

import type { ChatFormProps } from './types';
import type { FC } from 'react';

export const ChatForm: FC<ChatFormProps> = ({
  draft,
  formId,
  initialValues,
  isPending,
  onSubmit,
}) => {
  const { t } = useTranslation();

  const { name = initialValues.name, setName, portrait } = draft;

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
      onSubmit({ name, avatarChange });
    }
  };

  return (
    <Form
      externalActionsId={formId}
      avatarProps={{
        fallback: <IconForest />,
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
        label={t('chat.labels.name')}
        placeholder={t('forms.chat_name')}
        disabled={isPending}
        value={name}
        onChange={setName}
      />
    </Form>
  );
};
