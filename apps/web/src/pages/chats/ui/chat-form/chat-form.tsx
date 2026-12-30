import { Input } from '@goofy-grove/ui';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useAvatarChange } from '@features/avatar-change';

import { Form, IconForest } from '@shared/ui';

import type { ChatFormProps } from './types';
import type { FC } from 'react';

export const ChatForm: FC<ChatFormProps> = ({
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
      onSubmit({ name, avatarChange });
    }
  };

  return (
    <Form
      avatarProps={{
        fallback: <IconForest />,
        fileUid: resolvedAvatarUid,
        previewUrl: avatarPreviewUrl,
      }}
      isPending={isPending}
      errorMessage={errorMessage}
      submitLabel={submitLabel}
      headingText={t('forms.chat_heading')}
      headingHint={t('forms.chat_hint')}
      onSubmit={handleSubmit}
      onCancel={onCancel}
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
