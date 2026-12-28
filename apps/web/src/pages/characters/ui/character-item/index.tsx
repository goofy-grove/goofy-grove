import { Button } from '@goofy-grove/ui';
import { IconDotsVertical, IconPencil, IconTrash } from '@tabler/icons-react';
import { type FC } from 'react';
import { useTranslation } from 'react-i18next';

import { PortraitCard } from '@shared/ui';

import type { CharacterItemProps } from './types';

import './styles.scss';

export const CharacterItem: FC<CharacterItemProps> = ({
  uid,
  name,
  description,
  avatarUid,
  showActions,

  onEdit,
  onDelete,
  onClick,
  onOpenAction,
}) => {
  const { t } = useTranslation();

  const handleWithStopPropagation =
    (fn: () => void) => (event: React.MouseEvent<HTMLButtonElement>) => {
      event.stopPropagation();

      fn();
    };

  return (
    <PortraitCard
      className="character-item"
      name={name}
      description={description}
      avatarUid={avatarUid}
      onClick={() => onClick?.(uid)}
      actions={
        showActions ? (
          <>
            <Button
              variant="ghost"
              leftIcon={<IconPencil size={17} />}
              onClick={handleWithStopPropagation(() => onEdit?.(uid))}
            >
              {t('character.actions.edit')}
            </Button>

            <Button
              variant="ghost"
              color="error"
              leftIcon={<IconTrash size={17} />}
              onClick={handleWithStopPropagation(() => onDelete?.(uid))}
            >
              {t('character.actions.delete')}
            </Button>
          </>
        ) : undefined
      }
      footer={
        !showActions ? (
          <Button
            className="character-item__dots-actions"
            variant="ghost"
            leftIcon={<IconDotsVertical size={17} />}
            onClick={handleWithStopPropagation(() => onOpenAction?.(uid))}
          />
        ) : undefined
      }
    />
  );
};
