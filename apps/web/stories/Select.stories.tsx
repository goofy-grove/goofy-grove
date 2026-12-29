import { Select } from '@goofy-grove/ui';
import { useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';

import type { SelectItem } from '@goofy-grove/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

function SelectPreview({
  items,
  placeholder,
  multiple = false,
  initial = ['ru'],
}: {
  items: SelectItem[];
  placeholder: string;
  multiple?: boolean;
  initial?: string[];
}) {
  const [selected, setSelected] = useState(initial);

  return multiple ? (
    <Select
      closeTitle="Закрыть"
      items={items}
      placeholder={placeholder}
      multiselect
      selected={selected}
      onChange={setSelected}
    />
  ) : (
    <Select
      closeTitle="Закрыть"
      items={items}
      placeholder={placeholder}
      selected={selected[0]}
      onChange={(value) => setSelected([value])}
    />
  );
}

const meta = {
  title: 'Controls/Select',
  component: SelectPreview,
  args: {
    items: [
      { value: 'ru', label: 'Русский' },
      { value: 'en', label: 'English' },
      {
        value: 'long',
        label: 'Очень длинное название варианта для проверки переноса текста',
      },
    ],
    placeholder: 'Язык истории',
  },
  decorators: [
    (Story) => (
      <div style={{ width: 'min(100%, 320px)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SelectPreview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);

    const trigger = canvas.getByRole('button');

    await userEvent.click(trigger);
    const option = await page.findByRole('button', { name: 'English' });

    await userEvent.click(option);
    await expect(trigger).toHaveTextContent('English');
    await waitFor(() => expect(option).not.toBeInTheDocument());
  },
};

export const Placeholder: Story = { args: { initial: [] } };

export const Multiple: Story = {
  args: { multiple: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);

    const trigger = canvas.getByRole('button');

    await userEvent.click(trigger);
    const option = await page.findByRole('button', { name: 'English' });

    await userEvent.click(option);
    await expect(trigger).toHaveTextContent('Русский, English');
    await expect(option).toHaveClass('select__option--selected');
    await userEvent.click(option);
    await expect(option).not.toHaveClass('select__option--selected');

    const closeButton = page.queryByRole('button', { name: 'Закрыть' });

    await userEvent.click(closeButton ?? trigger);
    await waitFor(() => expect(option).not.toBeInTheDocument());
  },
};

export const LongList: Story = {
  args: {
    items: Array.from({ length: 30 }, (_, i) => ({
      value: String(i),
      label: `Вариант ${i + 1}`,
    })),
  },
};
