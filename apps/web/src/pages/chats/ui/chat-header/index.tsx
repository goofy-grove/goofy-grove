import { Avatar, Button, Dropdown } from '@goofy-grove/ui';
import { IconTrees, IconUsers } from '@tabler/icons-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useFileUrl } from '@shared/ui';

import type { ChatHeaderProps } from './types';
import type { FC } from 'react';

import './styles.scss';

export const ChatHeader: FC<ChatHeaderProps> = ({
  title,
  avatarUid,
  subtitle,
  users,
}) => {
  const { t } = useTranslation('translation', { keyPrefix: 'chat' });
  const avatarUrl = useFileUrl(avatarUid);
  const [isUsersOpen, setIsUsersOpen] = useState(false);

  return (
    <header className="chat-header">
      <div className="chat-header__mark">
        <Avatar
          src={avatarUrl || undefined}
          fallback={<IconTrees size={27} stroke={1.5} />}
          variant="unbordered"
        />
      </div>

      <div className="chat-header__title">
        <h1>{title}</h1>

        {subtitle && <p>{subtitle}</p>}
      </div>

      <div className="chat-users">
        <Dropdown
          isOpen={isUsersOpen}
          onShow={() => setIsUsersOpen(true)}
          onHide={() => setIsUsersOpen(false)}
          trigger={
            <Button
              variant="ghost"
              leftIcon={<IconUsers size={17} />}
              aria-label={t('users')}
            >
              {users.length}
            </Button>
          }
        >
          <ul className="chat-users__list">
            {users.map((user) => (
              <li key={user.id} className="chat-users__item">
                {user.name}
              </li>
            ))}
          </ul>
        </Dropdown>
      </div>
    </header>
  );
};
