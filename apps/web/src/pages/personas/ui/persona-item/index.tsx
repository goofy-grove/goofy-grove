import { Button } from '@goofy-grove/ui';
import { IconPencil, IconTrash } from '@tabler/icons-react';
import { type FC } from 'react';
import { useTranslation } from 'react-i18next';

import { PortraitCard } from '@shared/ui';

import type { PersonaItemProps } from './types';

export const PersonaItem: FC<PersonaItemProps> = ({
  uid,
  name,
  description,
  avatarUid,
  onEdit,
  onDelete,
}) => {
  const { t } = useTranslation();

  return (
    <PortraitCard
      className="persona-item"
      name={name}
      description={description}
      avatarUid={avatarUid}
      actions={
        <>
          <Button
            variant="ghost"
            leftIcon={<IconPencil size={17} />}
            onClick={() => onEdit?.(uid)}
          >
            {t('persona.actions.edit')}
          </Button>

          <Button
            variant="ghost"
            color="error"
            leftIcon={<IconTrash size={17} />}
            onClick={() => onDelete?.(uid)}
          >
            {t('persona.actions.delete')}
          </Button>
        </>
      }
    />
  );
};
