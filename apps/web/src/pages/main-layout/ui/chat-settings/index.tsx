import {
  AdaptiveNavigation,
  Button,
  IconLoader,
  List,
  ListItem,
  Text,
  useBreakpoint,
} from '@goofy-grove/ui';
import { IconChevronRight, IconSettings, IconTrash } from '@tabler/icons-react';
import { useId, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { ChatDeleteModal } from '@features/chat-delete';

import { useAuth } from '@entities/auth';
import {
  useChatNavigation,
  useChatsQuery,
  useCreateChatMutation,
  useDeleteChatMutation,
  useUpdateChatMutation,
} from '@entities/chat';

import { getApiErrorMessage, useDeleteConfirmation } from '@shared/lib';
import { FileAvatar, IconForest } from '@shared/ui';
import { FormActions } from '@shared/ui/form';

import { ChatForm, useChatDraft } from './chat-form';

import type { ChatFormValues } from './chat-form';
import type { ChatSettingsProps } from './types';

import './styles.scss';

export const ChatSettings = ({ target }: ChatSettingsProps) => {
  const { open, replace, close, back, canGoBack } = useChatNavigation();
  const isMobile = useBreakpoint('tablet-sm');

  const uid = target.mode === 'edit' ? target.uid : undefined;
  const { data: chats, isLoading, error } = useChatsQuery();

  const deleteChat = useDeleteChatMutation();

  const { handleDelete, confirmationProps } = useDeleteConfirmation(
    chats,
    deleteChat,
    close,
  );

  const chat = chats?.find((item) => item.uid === uid);

  const formId = useId();
  const draft = useChatDraft(chat?.avatar_uid ?? undefined);
  const chatName = draft.name?.trim() || chat?.name;
  const isFormReady = !uid || !!chat;

  const { user } = useAuth();
  const createChat = useCreateChatMutation();
  const updateChat = useUpdateChatMutation();
  const saveMutation = uid ? updateChat : createChat;
  const isPending = saveMutation.isPending || confirmationProps.isPending;

  const { t } = useTranslation();
  const title = uid ? t('chat.edit_title') : t('chat.create_title');
  const generalTitle = t('settings_modal.general');
  const submitLabel = uid ? t('forms.save_changes') : title;

  const handleSubmit = (values: ChatFormValues) => {
    if (uid) {
      updateChat.mutate({ uid, ...values });
    } else if (user) {
      createChat.mutate(values, { onSuccess: close });
    }
  };

  const handleClose = () => {
    if (!isPending) {
      close();
    }
  };

  const returnToHub = () => {
    if (isPending) {
      return;
    }

    if (canGoBack) {
      back();
    } else {
      replace({ ...target, section: undefined });
    }
  };

  const layoutProps = {
    subtitle: isMobile && !target.section ? undefined : chatName,
    hubHeader: (chat || chatName || draft.portrait.avatarPreviewUrl) && (
      <div className="chat-settings__overview">
        <FileAvatar
          className="chat-settings__avatar"
          size="fluid"
          fallback={<IconForest />}
          fileUid={draft.portrait.avatarUid}
          previewUrl={draft.portrait.avatarPreviewUrl}
        />
        {chatName && <Text tag="h2">{chatName}</Text>}
      </div>
    ),
    isHub: !target.section,
    onBack: isMobile && target.section ? returnToHub : undefined,
    navigation: isMobile ? (
      <List>
        <ListItem
          leftIcon={<IconSettings size={18} />}
          rightIcon={<IconChevronRight size={18} />}
          onClick={() => open({ ...target, section: 'general' })}
        >
          {generalTitle}
        </ListItem>
      </List>
    ) : (
      <div className="chat-settings__sections">
        <Text variant="secondary" className="chat-settings__caption">
          {t('settings_modal.sections')}
        </Text>
        <Button
          className="chat-settings__active"
          variant="ghost"
          align="start"
          leftIcon={<IconSettings size={18} />}
        >
          {generalTitle}
        </Button>
      </div>
    ),
    navigationFooter: !isMobile && chat && (
      <Button
        className="chat-settings__delete"
        variant="ghost"
        color="error"
        leftIcon={<IconTrash size={18} />}
        disabled={isPending}
        onClick={() => handleDelete(chat.uid)}
      >
        {t('chat.actions.delete')}
      </Button>
    ),
  };

  let body: ReactNode;

  if (isFormReady) {
    body = (
      <ChatForm
        draft={draft}
        formId={formId}
        initialValues={{ name: chat?.name ?? '' }}
        isPending={isPending}
        onSubmit={handleSubmit}
      />
    );
  } else if (isLoading) {
    body = <IconLoader size={40} isAnimated />;
  } else {
    body = <p>{error ? getApiErrorMessage(error, t) : t('chat.not_found')}</p>;
  }

  return (
    <>
      <AdaptiveNavigation
        layout="sections"
        {...layoutProps}
        isOpen
        title={title}
        onClose={handleClose}
        screen={{
          key: 'general',
          title: generalTitle,
          body,
          footer: isFormReady && (
            <FormActions
              formId={formId}
              errorMessage={
                saveMutation.isError
                  ? getApiErrorMessage(saveMutation.error, t)
                  : undefined
              }
              isPending={isPending}
              isSubmitDisabled={!user}
              submitLabel={submitLabel}
              onCancel={handleClose}
            />
          ),
        }}
      />
      <ChatDeleteModal {...confirmationProps} />
    </>
  );
};
