import { Text, IconLoader, Button, Menu, ConfirmModal } from '@goofy-grove/ui';
import { IconPlusFilled } from '@tabler/icons-react';
import { Link, useNavigate } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';

import {
  toChatSummary,
  useChatActions,
  useChatsQuery,
} from '@pages/chats/model';
import { ChatListItem } from '@pages/chats/ui/chat-list-item';

import { GroveScene, PageHeader } from '@shared/ui';

import './styles.scss';

export const ChatsPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data, isLoading } = useChatsQuery();

  const chats = (data ?? []).map(toChatSummary);

  const handleRedirectToChat = (uid: string) => {
    void navigate({
      to: '/chats/$uid',
      params: { uid },
    });
  };

  const {
    actions,
    menuTrigger,
    toggleMenu,
    closeMenu,
    isDeleteConfirmationOpen,
    handleCloseDeleteConfirmation,
    handleConfirmDeletion,
    isRemovePending,
  } = useChatActions();

  return (
    <div className="chats-page scrollbar">
      <PageHeader className="chats-page__header" title={t('menu.chats')}>
        <Button
          leftIcon={<IconPlusFilled size={18} />}
          onClick={() => void navigate({ to: '/chats/new' })}
        >
          {t('chat.create_title')}
        </Button>
      </PageHeader>

      <p className="chats-page__intro">{t('grove.chats_intro')}</p>

      <div className="chats-page__list scrollbar">
        {chats.map((chat) => (
          <ChatListItem
            key={chat.uid}
            {...chat}
            onOpen={handleRedirectToChat}
            onActions={toggleMenu}
          />
        ))}
      </div>

      <Menu
        contentClass="chats-page__list__dropdown"
        isOpen={!!menuTrigger}
        virtualReference={menuTrigger}
        items={actions}
        closeTitle={t('common.close')}
        onClose={closeMenu}
      />

      {isLoading && <IconLoader size={64} isAnimated />}

      {data?.length === 0 && (
        <div className="chats-page__empty">
          <GroveScene />

          <span className="chats-page__badge">{t('common.coming_soon')}</span>

          <Text tag="h2">{t('grove.chats_title')}</Text>

          <Text>{t('grove.chats_description')}</Text>

          <Link className="chats-page__link" to="/characters">
            {t('grove.explore_characters')} →
          </Link>
        </div>
      )}

      <ConfirmModal
        isOpen={isDeleteConfirmationOpen}
        message={t('chat.confirm_delete')}
        confirmLabel={t('chat.actions.delete')}
        cancelLabel={t('common.cancel')}
        isPending={isRemovePending}
        onConfirm={handleConfirmDeletion}
        onCancel={handleCloseDeleteConfirmation}
      />
    </div>
  );
};
