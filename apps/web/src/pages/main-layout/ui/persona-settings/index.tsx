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
import { useId } from 'react';
import { useTranslation } from 'react-i18next';

import {
  PersonaDeleteModal,
  usePersonaDeletion,
} from '@features/persona-delete';

import { useAuth } from '@entities/auth';
import {
  usePersonaNavigation,
  usePersonasQuery,
  useCreatePersonaMutation,
  useUpdatePersonaMutation,
} from '@entities/persona';

import { getApiErrorMessage } from '@shared/lib';
import { FileAvatar } from '@shared/ui/file-avatar';
import { FormActions } from '@shared/ui/form';

import { PersonaForm, usePersonaDraft } from './persona-form';

import type { PersonaFormValues } from './persona-form';
import type { PersonaSettingsProps } from './types';

import './styles.scss';

export const PersonaSettings = ({ target }: PersonaSettingsProps) => {
  const { open, replace, close, back, canGoBack } = usePersonaNavigation();
  const isMobile = useBreakpoint('tablet-sm');

  const uid = target.mode === 'edit' ? target.uid : undefined;
  const { data: personas, isLoading, error } = usePersonasQuery();

  const { handleDelete, confirmationProps } = usePersonaDeletion(
    personas,
    close,
  );

  const persona =
    confirmationProps.deletionTarget ||
    personas?.find((item) => item.uid === uid);

  const formId = useId();
  const draft = usePersonaDraft(persona?.avatar_uid ?? undefined);
  const personaName = draft.name?.trim() || persona?.name;
  const isFormReady = !uid || !!persona;

  const { user } = useAuth();
  const createPersona = useCreatePersonaMutation();
  const updatePersona = useUpdatePersonaMutation();
  const saveMutation = uid ? updatePersona : createPersona;
  const isPending = saveMutation.isPending || confirmationProps.isPending;

  const { t } = useTranslation();
  const title = uid ? t('persona.edit_title') : t('persona.create_title');
  const generalTitle = t('settings_modal.general');
  const submitLabel = uid ? t('forms.save_changes') : title;

  const handleSubmit = (values: PersonaFormValues) => {
    if (uid) {
      updatePersona.mutate({ uid, ...values }, { onSuccess: close });
    } else if (user) {
      createPersona.mutate(
        { ...values, creatorUid: user.uid },
        { onSuccess: close },
      );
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
    subtitle: isMobile && !target.section ? undefined : personaName,
    hubHeader: (persona || personaName || draft.portrait.avatarPreviewUrl) && (
      <div className="persona-settings__overview">
        <FileAvatar
          className="persona-settings__avatar"
          size="fluid"
          color="primary"
          fallbackName={personaName}
          fileUid={draft.portrait.avatarUid}
          previewUrl={draft.portrait.avatarPreviewUrl}
        />
        {personaName && <Text tag="h2">{personaName}</Text>}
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
      <div className="persona-settings__sections">
        <Text variant="secondary" className="persona-settings__caption">
          {t('settings_modal.sections')}
        </Text>
        <Button
          className="persona-settings__active"
          variant="ghost"
          align="start"
          leftIcon={<IconSettings size={18} />}
        >
          {generalTitle}
        </Button>
      </div>
    ),
    navigationFooter: !isMobile && persona && (
      <Button
        className="persona-settings__delete"
        variant="ghost"
        color="error"
        leftIcon={<IconTrash size={18} />}
        disabled={isPending}
        onClick={() => handleDelete(persona.uid)}
      >
        {t('persona.actions.delete')}
      </Button>
    ),
  };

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
          body: isFormReady ? (
            <PersonaForm
              draft={draft}
              formId={formId}
              initialValues={{
                name: persona?.name ?? '',
                description: persona?.description ?? '',
              }}
              isPending={isPending}
              onSubmit={handleSubmit}
            />
          ) : isLoading ? (
            <IconLoader size={40} isAnimated />
          ) : (
            <p>
              {error ? getApiErrorMessage(error, t) : t('persona.not_found')}
            </p>
          ),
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
      <PersonaDeleteModal {...confirmationProps} />
    </>
  );
};
