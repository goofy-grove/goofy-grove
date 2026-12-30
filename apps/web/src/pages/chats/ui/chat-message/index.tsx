import { Badge, Button } from '@goofy-grove/ui';
import { IconPencil } from '@tabler/icons-react';
import { useId } from 'react';
import { useTranslation } from 'react-i18next';

import { IdentityAvatar } from '@pages/chats/ui/identity-avatar';
import { RichEditor } from '@pages/chats/ui/rich-editor';
import { RichMessage } from '@pages/chats/ui/rich-message';

import type { ChatMessageProps } from './types';
import type { FC } from 'react';

import './styles.scss';

export const ChatMessage: FC<ChatMessageProps> = ({ message, edit }) => {
  const { t } = useTranslation('translation', { keyPrefix: 'chat' });
  const titleId = useId();
  const editing = edit?.editing ? edit : undefined;

  const canBeEdited =
    edit !== undefined &&
    message.author?.kind === 'persona' &&
    message.author.own &&
    !edit.disabled &&
    !message.removed &&
    !edit.editing;

  return (
    <article
      className={`chat-message chat-message--${message.author?.kind ?? 'deleted'}`}
      aria-labelledby={titleId}
    >
      <IdentityAvatar identity={message.author} />

      <div className="chat-message__main">
        <header className="chat-message__header">
          <h3 id={titleId}>{message.author?.name ?? t('deleted_author')}</h3>

          {message.author && (
            <Badge
              color={
                message.author.kind === 'character' ? 'secondary' : 'primary'
              }
            >
              {t(message.author.kind)}
            </Badge>
          )}

          <time>{message.time}</time>

          {message.edited && (
            <span className="chat-message__edited">{t('edited')}</span>
          )}

          {canBeEdited && edit && (
            <Button
              size="compact"
              variant="ghost"
              type="button"
              className="chat-message__edit"
              onClick={() => edit.onStartEdit(message.id)}
              aria-label={`${t('edit')}: ${message.author?.name ?? t('deleted_author')}`}
            >
              <IconPencil size={14} />

              {t('edit')}
            </Button>
          )}
        </header>

        {message.removed ? (
          <p>{t('removed_message')}</p>
        ) : editing ? (
          <div className="chat-message__editing">
            <RichEditor
              initialContent={message.content}
              sendLabel={t('save')}
              onCancel={() => editing.onStopEdit(message.id)}
              onSend={(content) => {
                editing.onSave(message.id, content);
                editing.onStopEdit(message.id);
              }}
            />
          </div>
        ) : (
          <RichMessage content={message.content} />
        )}
      </div>
    </article>
  );
};
