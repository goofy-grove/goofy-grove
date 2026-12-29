import { Menu } from '@goofy-grove/ui';
import { IconPencil, IconTrash } from '@tabler/icons-react';

import { useItemMenu } from '@shared/lib';

import { edit, remove } from './constants';

import type { Decorator } from '@storybook/react-vite';

export const WithActions: Decorator = (Story, { args }) => {
  const { target, toggleMenu, closeMenu } = useItemMenu<string>();

  return (
    <div style={{ width: 'min(100%, 300px)' }}>
      <Story
        args={{
          ...args,
          onOpenAction: toggleMenu,
        }}
      />
      <Menu
        isOpen={!!target}
        virtualReference={target?.trigger}
        onClose={closeMenu}
        closeTitle="Close"
        items={[
          {
            id: 'edit',
            title: 'Edit',
            Icon: <IconPencil size={17} />,
            onClick: () => {
              edit(target?.value);
            },
          },
          {
            id: 'delete',
            title: 'Delete',
            Icon: <IconTrash size={17} />,
            color: 'error',
            onClick: () => {
              remove(target?.value);
            },
          },
        ]}
      />
    </div>
  );
};
