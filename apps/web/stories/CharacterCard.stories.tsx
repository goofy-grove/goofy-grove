import { expect, fn, screen, userEvent, within } from 'storybook/test';

import { CharacterItem } from '@pages/characters/ui/character-item';

import { edit, remove } from './portrait-card/constants';
import { WithActions } from './portrait-card/with-actions';

import type { PortraitStoryArgs } from './portrait-card/types';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'Cards/Character',
  component: CharacterItem,
  args: {
    uid: 'demo',
    name: 'Мох',
    description:
      'Хранитель рощи. Собирает потерянные истории и никогда не выходит из дома без термоса.',
    avatarUid: null,
    onOpenAction: fn(),
  },
  decorators: [WithActions],
} satisfies Meta<PortraitStoryArgs>;

export default meta;
type Story = StoryObj<PortraitStoryArgs>;

export const Default: Story = {};

export const LongContent: Story = {
  args: {
    name: 'Очень длинное имя хранителя забытой рощи',
    description: 'Длинное описание с деталями характера и истории. '.repeat(12),
  },
};

export const WithoutDescription: Story = { args: { description: '' } };

export const MenuActions: Story = {
  play: async ({ canvasElement, args }) => {
    const trigger = within(canvasElement).getByRole('button');

    await userEvent.click(trigger);

    const editItem = await screen.findByText(/Изменить|Edit/);

    await userEvent.click(editItem);
    await expect(edit).toHaveBeenCalledWith(args.uid);

    await userEvent.click(trigger);

    const deleteItem = await screen.findByText(/Удалить|Delete/);

    await userEvent.click(deleteItem);
    await expect(remove).toHaveBeenCalledWith(args.uid);
  },
};

export const SwitchMenu: Story = {
  args: {
    additionalPortraits: [{ uid: 'second', name: 'Лист', description: '' }],
  },
  render: ({ additionalPortraits, ...args }) => (
    <>
      <CharacterItem {...args} />
      {additionalPortraits?.map((portrait) => (
        <CharacterItem key={portrait.uid} {...args} {...portrait} />
      ))}
    </>
  ),
  play: async ({ canvasElement }) => {
    if (window.matchMedia('screen and (max-width: 600px)').matches) {
      return;
    }

    const [first, second] = within(canvasElement).getAllByRole('button');

    await userEvent.click(first);
    await screen.findByText(/Изменить|Edit/);
    await userEvent.click(second);
    await userEvent.click(screen.getByText(/Изменить|Edit/));
    await expect(edit).toHaveBeenLastCalledWith('second');

    await userEvent.click(first);
    await screen.findByText(/Изменить|Edit/);
    await userEvent.click(first);
    await expect(screen.queryByText(/Изменить|Edit/)).toBeNull();
  },
};
