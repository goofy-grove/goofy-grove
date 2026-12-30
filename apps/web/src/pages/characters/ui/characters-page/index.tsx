import { Button, ConfirmModal, IconLoader, Menu, Text } from '@goofy-grove/ui';
import { IconPlusFilled } from '@tabler/icons-react';
import { useNavigate } from '@tanstack/react-router';
import { type FC } from 'react';
import { useTranslation } from 'react-i18next';

import { useCharacterActions } from '@pages/characters/model';
import { CharacterItem } from '@pages/characters/ui/character-item';

import { useCharactersQuery } from '@entities/character';

import { useEntityMenu } from '@shared/lib';
import { GroveScene, PageHeader, PortraitPreview } from '@shared/ui';

import './styles.scss';

export const CharactersPage: FC = () => {
  const { data, isLoading } = useCharactersQuery();
  const { selected, menuTrigger, toggleMenu, closeMenu } = useEntityMenu(data);

  const {
    actions,
    deletionTarget,
    deleteFailed,
    isPending,
    handleConfirmDelete,
    handleCancelDelete,
    handleEdit,
  } = useCharacterActions(data, selected?.uid);

  const { t } = useTranslation();
  const navigate = useNavigate();

  const hasCharacters = !isLoading && !!data?.length;

  return (
    <div className="characters-page">
      <PageHeader
        className="characters-page__header"
        title={t('character.list_title')}
      >
        <Button
          leftIcon={<IconPlusFilled size={18} />}
          onClick={() => void navigate({ to: '/characters/new' })}
        >
          {t('character.create_title')}
        </Button>
      </PageHeader>

      <p className="characters-page__intro">{t('grove.characters_intro')}</p>

      {isLoading && (
        <div className="characters-page__loader">
          <IconLoader size={64} isAnimated />
        </div>
      )}

      {!isLoading && !hasCharacters && (
        <div className="characters-page__empty">
          <GroveScene />

          <Text tag="h3">{t('character.empty')}</Text>

          <Text>{t('grove.characters_empty')}</Text>
        </div>
      )}

      <div className="characters-page__list scrollbar">
        {hasCharacters &&
          data.map((character) => (
            <CharacterItem
              uid={character.uid}
              name={character.name}
              description={character.description}
              avatarUid={character.avatar_uid}
              key={character.uid}
              onOpenAction={toggleMenu}
              onClick={handleEdit}
            />
          ))}
      </div>

      <ConfirmModal
        isOpen={!!deletionTarget}
        title={t('character.confirm_delete')}
        message={t('common.irreversible_action')}
        confirmLabel={t('character.actions.delete')}
        cancelLabel={t('common.cancel')}
        isPending={isPending}
        errorMessage={deleteFailed ? t('common.delete_failed') : undefined}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      >
        {deletionTarget && (
          <PortraitPreview
            avatarProps={{
              color: 'secondary',
              fileUid: deletionTarget.avatar_uid,
            }}
            name={deletionTarget.name}
            description={deletionTarget.description}
          />
        )}
      </ConfirmModal>

      <Menu
        isOpen={!!menuTrigger}
        virtualReference={menuTrigger}
        items={actions}
        sheetHeader={
          selected && (
            <PortraitPreview
              avatarProps={{ color: 'secondary', fileUid: selected.avatar_uid }}
              name={selected.name}
              description={selected.description}
            />
          )
        }
        closeTitle={t('common.cancel')}
        onClose={closeMenu}
      />
    </div>
  );
};
