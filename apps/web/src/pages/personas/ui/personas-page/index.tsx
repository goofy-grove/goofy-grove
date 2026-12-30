import { Button, ConfirmModal, IconLoader, Menu, Text } from '@goofy-grove/ui';
import { IconPlusFilled } from '@tabler/icons-react';
import { useNavigate } from '@tanstack/react-router';
import { type FC } from 'react';
import { useTranslation } from 'react-i18next';

import { usePersonaActions } from '@pages/personas/model';
import { PersonaItem } from '@pages/personas/ui/persona-item';

import { usePersonasQuery } from '@entities/persona';

import { useEntityMenu } from '@shared/lib';
import { GroveScene, PageHeader, PortraitPreview } from '@shared/ui';

import './styles.scss';

export const PersonasPage: FC = () => {
  const { data, isLoading } = usePersonasQuery();

  const { selected, menuTrigger, toggleMenu, closeMenu } = useEntityMenu(data);

  const {
    actions,
    deletionTarget,
    deleteFailed,
    isPending,
    handleConfirmDelete,
    handleCancelDelete,
  } = usePersonaActions(data, selected?.uid);

  const { t } = useTranslation();
  const navigate = useNavigate();

  const hasPersonas = !isLoading && !!data?.length;

  return (
    <div className="personas-page">
      <PageHeader
        className="personas-page__header"
        title={t('persona.list_title')}
      >
        <Button
          leftIcon={<IconPlusFilled size={18} />}
          onClick={() => void navigate({ to: '/personas/new' })}
        >
          {t('persona.create_title')}
        </Button>
      </PageHeader>

      <p className="personas-page__intro">{t('grove.personas_intro')}</p>

      {isLoading && (
        <div className="personas-page__loader">
          <IconLoader size={64} isAnimated />
        </div>
      )}

      {!isLoading && !hasPersonas && (
        <div className="personas-page__empty">
          <GroveScene />

          <Text tag="h3">{t('persona.empty')}</Text>

          <Text>{t('grove.personas_empty')}</Text>
        </div>
      )}

      <div className="personas-page__list scrollbar">
        {hasPersonas &&
          data.map((persona) => (
            <PersonaItem
              uid={persona.uid}
              name={persona.name}
              description={persona.description}
              avatarUid={persona.avatar_uid}
              key={persona.uid}
              onOpenAction={toggleMenu}
            />
          ))}
      </div>

      <ConfirmModal
        isOpen={!!deletionTarget}
        title={t('persona.confirm_delete')}
        message={t('common.irreversible_action')}
        confirmLabel={t('persona.actions.delete')}
        cancelLabel={t('common.cancel')}
        isPending={isPending}
        errorMessage={deleteFailed ? t('common.delete_failed') : undefined}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      >
        {deletionTarget && (
          <PortraitPreview
            avatarProps={{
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
              avatarProps={{ fileUid: selected.avatar_uid }}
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
