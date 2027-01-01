import { Avatar, Badge, Checkbox, List, ListItem } from '@goofy-grove/ui';
import { IconChevronRight, IconSettings } from '@tabler/icons-react';
import { fn } from 'storybook/test';

import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'UI/List',
  component: List,
  subcomponents: { ListItem },
} satisfies Meta<typeof List>;

export default meta;

export const Navigation: StoryObj<typeof meta> = {
  render: () => (
    <List>
      <ListItem
        onClick={fn()}
        indicator={0}
        rightIcon={<IconChevronRight size={18} />}
      >
        Участники
      </ListItem>
      <ListItem
        onClick={fn()}
        indicator={3}
        rightIcon={<IconChevronRight size={18} />}
      >
        Персонажи
      </ListItem>
      <ListItem
        onClick={fn()}
        disabled
        indicator="Название и обложка"
        rightIcon={<IconChevronRight size={18} />}
      >
        Основное
      </ListItem>
    </List>
  ),
};

export const Settings: StoryObj<typeof meta> = {
  render: () => (
    <List>
      <ListItem
        leftIcon={<Avatar size="small" fallbackName="Аня" />}
        indicator={<Badge>Владелец</Badge>}
      >
        Аня
      </ListItem>
      <ListItem
        leftIcon={<IconSettings size={20} />}
        indicator={<Checkbox defaultChecked />}
      >
        Уведомления
      </ListItem>
    </List>
  ),
};
