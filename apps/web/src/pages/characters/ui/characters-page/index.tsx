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
    pendingDeleteUid,
    deleteCharacter,
    actions,
    handleCancelDelete,
    handleConfirmDelete,
    handleEdit,
  } = useCharacterActions(selected?.uid);

  const { t } = useTranslation();
  const navigate = useNavigate();

  const hasCharacters = !isLoading && !!data?.length;

  return (
    <div className="characters-page">
      <PageHeader title={t('character.list_title')}>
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
        isOpen={pendingDeleteUid !== null}
        message={t('character.confirm_delete')}
        confirmLabel={t('character.actions.delete')}
        cancelLabel={t('common.cancel')}
        isPending={deleteCharacter.isPending}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />

      <Menu
        isOpen={!!menuTrigger}
        virtualReference={menuTrigger}
        items={actions}
        sheetHeader={
          selected && (
            <PortraitPreview
              name={selected.name}
              description={selected.description}
              avatarUid={selected.avatar_uid}
            />
          )
        }
        closeTitle={t('common.cancel')}
        onClose={closeMenu}
      />
    </div>
  );
};
