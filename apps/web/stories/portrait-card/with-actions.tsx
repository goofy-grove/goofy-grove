import { Menu } from '@goofy-grove/ui';
import { IconPencil, IconTrash } from '@tabler/icons-react';

import { useEntityMenu } from '@shared/lib';
import { PortraitPreview } from '@shared/ui';

import { edit, remove } from './constants';

import type { PortraitStoryArgs } from './types';
import type { Decorator } from '@storybook/react-vite';

export const WithActions: Decorator<PortraitStoryArgs> = (
  Story,
  { args, parameters },
) => {
  const { selected, menuTrigger, toggleMenu, closeMenu } = useEntityMenu([
    args,
    ...(args.additionalPortraits ?? []),
  ]);

  return (
    <div style={{ width: 'min(100%, 300px)' }}>
      <Story
        args={{
          ...args,
          onOpenAction: toggleMenu,
        }}
      />
      <Menu
        isOpen={!!menuTrigger}
        virtualReference={menuTrigger}
        onClose={closeMenu}
        sheetHeader={
          selected && (
            <PortraitPreview
              name={selected.name}
              description={selected.description}
              avatarProps={{
                color:
                  parameters.avatarColor === 'secondary'
                    ? 'secondary'
                    : undefined,
                fileUid: selected.avatarUid,
              }}
            />
          )
        }
        closeTitle="Cancel"
        items={[
          {
            id: 'edit',
            title: 'Edit',
            Icon: <IconPencil size={17} />,
            onClick: () => {
              edit(selected?.uid);
            },
          },
          {
            id: 'delete',
            title: 'Delete',
            Icon: <IconTrash size={17} />,
            color: 'error',
            onClick: () => {
              remove(selected?.uid);
            },
          },
        ]}
      />
    </div>
  );
};
