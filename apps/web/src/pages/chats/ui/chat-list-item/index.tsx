import { Button } from '@goofy-grove/ui';
import { IconDotsVertical } from '@tabler/icons-react';
import { type FC, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { FileAvatar, IconForest } from '@shared/ui';

import { MAX_VISIBLE_CHARACTERS } from './constants';

import type { ChatListItemProps } from './types';

import './styles.scss';

export const ChatListItem: FC<ChatListItemProps> = ({
  uid,
  title,
  avatarUid,
  imageUrl,
  characters,
  lastMessage,
  generatingCharacterName,
  onOpen,
  onActions,
}) => {
  const { t } = useTranslation();
  const visibleCharacters = characters.slice(0, MAX_VISIBLE_CHARACTERS);

  const handleActions = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();

    onActions?.(uid, e.currentTarget);
  };

  let preview: ReactNode;

  if (generatingCharacterName) {
    preview = (
      <div className="chat-list-item__generating-block">
        <span className="chat-list-item__pulse" />

        <p className="chat-list-item__preview-responding-name">
          {generatingCharacterName}
        </p>

        <span>{t('chat.list.responding')}</span>
      </div>
    );
  } else if (lastMessage) {
    preview = (
      <div className="chat-list-item__message-block">
        <span className="chat-list-item__author">
          {lastMessage.author ?? t('chat.deleted_author')}
        </span>

        <span className="chat-list-item__text">{lastMessage.text}</span>
      </div>
    );
  } else {
    preview = t('chat.list.no_messages');
  }

  return (
    <article className="chat-list-item" onClick={() => onOpen?.(uid)}>
      <div className="chat-list-item__image">
        <FileAvatar
          previewUrl={imageUrl}
          fileUid={avatarUid}
          fallback={<IconForest />}
          size="fluid"
        />
      </div>

      <div className="chat-list-item__content">
        <h3 className="chat-list-item__title">{title}</h3>

        <div
          className={`chat-list-item__preview ${generatingCharacterName ? 'chat-list-item__preview--generating' : ''}`}
        >
          {preview}
        </div>

        <div className="chat-list-item__cast">
          <div className="chat-list-item__avatars">
            {visibleCharacters.map((character) => (
              <div className="chat-list-item__avatar" key={character.id}>
                <FileAvatar
                  previewUrl={character.previewUrl}
                  fileUid={character.avatarUid}
                  color="secondary"
                  fallbackName={character.name}
                  size="fluid"
                />
              </div>
            ))}
          </div>

          <span
            title={characters.map((character) => character.name).join(', ')}
          >
            {t('chat.list.characters', { count: characters.length })}
          </span>
        </div>
      </div>

      {onActions && (
        <div className="chat-list-item__actions">
          <Button
            variant="ghost"
            leftIcon={<IconDotsVertical size={24} />}
            onClick={handleActions}
          />
        </div>
      )}
    </article>
  );
};
