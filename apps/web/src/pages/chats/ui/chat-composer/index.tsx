import { useTranslation } from 'react-i18next';

import { PersonaSelect } from '@pages/chats/ui/persona-select';
import { RichEditor } from '@pages/chats/ui/rich-editor';

import type { ChatComposerProps } from './types';
import type { FC } from 'react';

import './styles.scss';

export const ChatComposer: FC<ChatComposerProps> = ({
  personas,
  selectedId,
  onPersonaChange,
  onSend,
  blocked = false,
  initialContent,
  readOnly = false,
}) => {
  const { t } = useTranslation('translation', { keyPrefix: 'chat' });

  if (readOnly) {
    return <p className="chat-read-only">{t('read_only')}</p>;
  }

  const available = personas.filter(
    (identity) => identity.kind === 'persona' && identity.own,
  );

  const selected = available.find((identity) => identity.id === selectedId);

  return (
    <section className="chat-composer" aria-label={t('editor')}>
      <div className="chat-composer__identity">
        <span>{t('write_as')}</span>

        <PersonaSelect
          personas={available}
          selectedId={selectedId}
          onChange={onPersonaChange}
        />
      </div>

      <RichEditor
        initialContent={initialContent}
        blocked={blocked || !selected}
        onSend={onSend}
      />
    </section>
  );
};
