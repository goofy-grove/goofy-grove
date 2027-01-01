import {
  AdaptiveNavigation,
  Button,
  IconLoader,
  List,
  ListItem,
  Text,
  useBreakpoint,
} from '@goofy-grove/ui';
import { IconChevronRight, IconSettings } from '@tabler/icons-react';
import { useId } from 'react';
import { useTranslation } from 'react-i18next';

import { useAuth } from '@entities/auth';
import {
  useCharacterNavigation,
  useCharactersQuery,
  useCreateCharacterMutation,
  useUpdateCharacterMutation,
} from '@entities/character';

import { getApiErrorMessage } from '@shared/lib';
import { FileAvatar } from '@shared/ui/file-avatar';
import { FormActions } from '@shared/ui/form';

import { CharacterForm, useCharacterDraft } from './character-form';

import type { CharacterFormValues } from './character-form';
import type { CharacterSettingsProps } from './types';

import './styles.scss';

export const CharacterSettings = ({ target }: CharacterSettingsProps) => {
  const { open, replace, close, back, canGoBack } = useCharacterNavigation();
  const isMobile = useBreakpoint('tablet-sm');

  const uid = target.mode === 'edit' ? target.uid : undefined;
  const { data: characters, isLoading, error } = useCharactersQuery();
  const character = characters?.find((item) => item.uid === uid);

  const formId = useId();
  const draft = useCharacterDraft(character?.avatar_uid ?? undefined);
  const characterName = draft.name?.trim() || character?.name;
  const isFormReady = !uid || !!character;

  const { user } = useAuth();
  const createCharacter = useCreateCharacterMutation();
  const updateCharacter = useUpdateCharacterMutation();
  const saveMutation = uid ? updateCharacter : createCharacter;
  const { isPending } = saveMutation;

  const { t } = useTranslation();
  const title = uid ? t('character.edit_title') : t('character.create_title');
  const generalTitle = t('character.general');
  const submitLabel = uid ? t('forms.save_changes') : title;

  const handleSubmit = (values: CharacterFormValues) => {
    if (uid) {
      updateCharacter.mutate({ uid, ...values }, { onSuccess: close });
    } else if (user) {
      createCharacter.mutate(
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
    if (isPending || target.mode !== 'edit') {
      return;
    }

    if (canGoBack) {
      back();
    } else {
      replace({ type: 'character', mode: 'edit', uid: target.uid });
    }
  };

  const layoutProps =
    target.mode === 'create'
      ? { layout: 'single' as const }
      : {
          layout: 'sections' as const,
          subtitle: isMobile && !target.section ? undefined : characterName,
          hubHeader: character && (
            <div className="character-settings__overview">
              <FileAvatar
                className="character-settings__avatar"
                size="fluid"
                color="secondary"
                fallbackName={characterName}
                fileUid={draft.portrait.avatarUid}
                previewUrl={draft.portrait.avatarPreviewUrl}
              />
              <Text tag="h2">{characterName}</Text>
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
            <Button
              variant="subtle"
              align="start"
              leftIcon={<IconSettings size={18} />}
            >
              {generalTitle}
            </Button>
          ),
        };

  return (
    <AdaptiveNavigation
      {...layoutProps}
      isOpen
      title={title}
      onClose={handleClose}
      screen={{
        key: uid ? 'general' : 'create',
        title: uid ? generalTitle : title,
        body: isFormReady ? (
          <CharacterForm
            draft={draft}
            formId={formId}
            initialValues={{
              name: character?.name ?? '',
              description: character?.description ?? '',
            }}
            isPending={isPending}
            onSubmit={handleSubmit}
          />
        ) : isLoading ? (
          <IconLoader size={40} isAnimated />
        ) : (
          <p>
            {error ? getApiErrorMessage(error, t) : t('character.not_found')}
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
  );
};
