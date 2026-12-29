import { Select } from '@goofy-grove/ui';
import { useTranslation } from 'react-i18next';

import { IdentityAvatar } from '@pages/chats/ui/identity-avatar';

import type { PersonaSelectProps } from './types';
import type { FC } from 'react';

import './styles.scss';

export const PersonaSelect: FC<PersonaSelectProps> = ({
  personas,
  selectedId,
  onChange,
}) => {
  const { t } = useTranslation();

  const renderPersona = (id: string) => {
    const persona = personas.find((item) => item.id === id);

    return (
      persona && (
        <span className="chat-persona-select__value">
          <IdentityAvatar identity={persona} small />

          <span>{persona.name}</span>
        </span>
      )
    );
  };

  return (
    <Select
      className="chat-persona-select"
      items={personas.map((persona) => ({
        value: persona.id,
        label: persona.name,
      }))}
      selected={selectedId}
      placeholder={t('chat.choose')}
      closeTitle={t('common.close')}
      onChange={onChange}
      renderOption={(item) => renderPersona(item.value)}
      renderValue={(items) => renderPersona(items[0].value)}
    />
  );
};
