import { Menu } from '@goofy-grove/ui';
import { IconPencil, IconTrash } from '@tabler/icons-react';
import { expect, fn, userEvent, within } from 'storybook/test';

import { toChatSummary } from '@pages/chats/model';
import { ChatListItem } from '@pages/chats/ui/chat-list-item';
import { ChatMenuHeader } from '@pages/chats/ui/chat-menu-header';

import { useEntityMenu } from '@shared/lib';

import forest from './assets/forest.svg';

import type { Meta, StoryObj } from '@storybook/react-vite';

const summary = toChatSummary({
  uid: 'lighthouse',
  name: 'Ночь у старого маяка',
  created_at: new Date('2026-09-16T12:40:00+03:00'),
  creator_uid: 'me',
  avatar_uid: null,
  members: [],
  last_message: null,
  characters: [
    {
      uid: 'owl',
      name: 'Сова',
      description: '',
      creator_uid: 'me',
      avatar_uid: null,
      chat_uid: 'lighthouse',
      connected_at: new Date('2026-09-16T12:40:00+03:00'),
    },
    {
      uid: 'moss',
      name: 'Мох',
      description: '',
      creator_uid: 'me',
      avatar_uid: null,
      chat_uid: 'lighthouse',
      connected_at: new Date('2026-09-16T12:40:00+03:00'),
    },
  ],
});

const meta = {
  title: 'Chat/List item',
  component: ChatListItem,
  args: {
    uid: summary.uid,
    title: summary.title,
    avatarUid: summary.avatarUid,
    imageUrl: forest,
    characters: summary.characters,
    lastMessage: {
      author: 'Сова',
      text: 'Кажется, за дверью кто-то есть. Ты тоже слышишь эти шаги?',
    },
    activity: { label: '12:40', dateTime: '2026-09-16T12:40:00+03:00' },
    onOpen: fn(),
    onActions: fn(),
  },
  decorators: [
    (Story) => (
      <div style={{ width: 'min(100%, 820px)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ChatListItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Generating: Story = {
  args: { generatingCharacterName: 'Сова' },
};

export const FirstMessage: Story = {
  args: { lastMessage: undefined, activity: undefined, imageUrl: undefined },
};

export const WithoutCharacters: Story = {
  args: { characters: [], imageUrl: undefined },
};

export const WithoutActions: Story = { args: { onActions: undefined } };

export const BrokenImage: Story = {
  args: { imageUrl: '/missing-chat-scene.png' },
};

export const LongContent: Story = {
  args: {
    title:
      'Очень длинная история о том, как хранители рощи отправились к забытому маяку',
    lastMessage: {
      author: 'Хранитель далёкой северной рощи',
      text: 'На пороге лежало письмо. Никто не знал, откуда оно взялось, но каждый узнавал почерк. '.repeat(
        4,
      ),
    },
    characters: Array.from({ length: 8 }, (_, index) => ({
      id: `character-${index}`,
      name: `Персонаж ${index + 1}`,
      initials: String(index + 1),
    })),
  },
};

export const Mobile: Story = {
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  parameters: {
    viewport: {
      options: {
        mobile1: {
          name: 'Small phone',
          styles: { width: '320px', height: '640px' },
          type: 'mobile',
        },
      },
    },
  },
};

export const English: Story = {
  globals: { locale: 'en' },
  args: {
    title: 'A night at the old lighthouse',
    generatingCharacterName: 'Owl',
    characters: [
      { id: 'owl', name: 'Owl', initials: 'O' },
      { id: 'moss', name: 'Moss', initials: 'M' },
    ],
  },
};

export const InList: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 12 }}>
      <ChatListItem {...args} />

      <ChatListItem
        {...args}
        uid="observatory"
        title="Там, где светятся грибы"
        imageUrl={undefined}
        generatingCharacterName="Мох"
        activity={{ label: '12:38', dateTime: '2026-09-16T12:38:00+03:00' }}
      />

      <ChatListItem
        {...args}
        uid="first-story"
        title="Дом на краю леса"
        imageUrl={undefined}
        lastMessage={undefined}
        activity={{ label: 'Вчера', dateTime: '2026-09-15' }}
      />
    </div>
  ),
};

export const Actions: Story = {
  render: function Actions(args) {
    const { selected, menuTrigger, toggleMenu, closeMenu } = useEntityMenu([
      args,
    ]);

    return (
      <>
        <ChatListItem {...args} onActions={toggleMenu} />
        <Menu
          isOpen={!!menuTrigger}
          virtualReference={menuTrigger}
          sheetHeader={selected && <ChatMenuHeader {...selected} />}
          closeTitle="Отмена"
          onClose={closeMenu}
          items={[
            {
              id: 'edit',
              title: 'Изменить',
              Icon: <IconPencil size={17} />,
              onClick: fn(),
            },
            {
              id: 'delete',
              title: 'Удалить',
              Icon: <IconTrash size={17} />,
              color: 'error',
              onClick: fn(),
            },
          ]}
        />
      </>
    );
  },
};

export const OpenAndActions: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const actions = canvas.getByRole('button');

    await userEvent.click(actions);
    await expect(args.onActions).toHaveBeenCalledWith(args.uid, actions);
    await expect(args.onOpen).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByText(args.title));
    await expect(args.onOpen).toHaveBeenCalledWith(args.uid);
  },
};
