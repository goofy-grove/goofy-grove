import { useNavigate } from '@tanstack/react-router';
import { type FC } from 'react';
import { useTranslation } from 'react-i18next';

import {
  useChatsQuery,
  useCreateChatMutation,
  useUpdateChatMutation,
} from '@pages/chats/model';
import { ChatForm } from '@pages/chats/ui/chat-form';
import type { ChatFormValues } from '@pages/chats/ui/chat-form/types';

import { getApiErrorMessage } from '@shared/api';
import { FormLayout } from '@shared/ui';

import type { ChatFormPageProps } from './types';

export const ChatFormPage: FC<ChatFormPageProps> = ({ mode, uid }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data, isLoading } = useChatsQuery();
  const createMutation = useCreateChatMutation();
  const updateMutation = useUpdateChatMutation();
  const isEditMode = mode === 'edit';
  const mutation = isEditMode ? updateMutation : createMutation;

  const handleBack = () => void navigate({ to: '/chats' });

  const handleSubmit = async (values: ChatFormValues) => {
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

  const chat = mode === 'edit' ? data?.find((item) => item.uid === uid) : null;
  const isPageLoading = isEditMode && isLoading;
  const isNotFound = isEditMode && !chat;
  const canRenderForm = !isPageLoading && !isNotFound;

  return (
    <FormLayout
      className="chat-form-page"
      title={isEditMode ? t('chat.edit_title') : t('chat.create_title')}
      intro={t('forms.chat_intro')}
      backLabel={t('common.back')}
      onBack={handleBack}
      backDisabled={mutation.isPending}
      isLoading={isPageLoading}
      notFound={isNotFound}
      notFoundMessage={isNotFound ? t('chat.not_found') : undefined}
    >
      {canRenderForm && (
        <ChatForm
          key={isEditMode ? chat!.uid : 'create'}
          initialValues={{
            name: chat?.name ?? '',
          }}
          avatarUid={chat?.avatar_uid || undefined}
          isPending={mutation.isPending}
          errorMessage={
            mutation.isError ? getApiErrorMessage(mutation.error, t) : undefined
          }
          submitLabel={
            isEditMode ? t('forms.save_changes') : t('chat.create_title')
          }
          onSubmit={handleSubmit}
          onCancel={handleBack}
        />
      )}
    </FormLayout>
  );
};
