import { expect, fn, screen, userEvent, within } from 'storybook/test';

import { PersonaItem } from '@pages/personas/ui/persona-item';

import { edit, remove } from './portrait-card/constants';
import { WithActions } from './portrait-card/with-actions';

import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'Cards/Persona',
  component: PersonaItem,
  args: {
    uid: 'demo',
    name: 'Мох',
    description:
      'Хранитель рощи. Собирает потерянные истории и никогда не выходит из дома без термоса.',
    avatarUid: null,
    onOpenAction: fn(),
  },
  decorators: [WithActions],
} satisfies Meta<typeof PersonaItem>;

export default meta;
type Story = StoryObj<typeof meta>;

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
