import {
  AdaptiveDropdown,
  Avatar,
  BottomSheet,
  Button,
  Card,
  Input,
  Menu,
} from '@goofy-grove/ui';
import { IconPencil, IconTrash } from '@tabler/icons-react';
import { useState } from 'react';
import { expect, screen, userEvent, within } from 'storybook/test';

import { useItemMenu } from '@shared/lib';

import type { VirtualElement } from '@floating-ui/react';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = { title: 'Controls/Overview' } satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Buttons: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
      <Button>Save</Button>

      <Button variant="ghost">Cancel</Button>

      <Button color="error" variant="ghost">
        Delete
      </Button>

      <Button disabled>Saving…</Button>
    </div>
  ),
};

export const SubtleButtons: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
      <Button variant="subtle">Cancel</Button>
      <Button variant="subtle" color="error">
        Delete
      </Button>
      <Button variant="subtle" color="warning">
        Warning
      </Button>
      <Button variant="subtle" color="success">
        Success
      </Button>
      <Button variant="subtle" color="info">
        Info
      </Button>
      <Button variant="subtle" size="compact">
        Compact
      </Button>
      <Button variant="subtle" disabled>
        Disabled
      </Button>
    </div>
  ),
};

export const Fields: Story = {
  render: function Fields() {
    const [value, setValue] = useState('Moss');

    return (
      <div style={{ maxWidth: 480, display: 'grid', gap: 24 }}>
        <Input label="Name" value={value} onChange={setValue} />

        <Input
          label="Description"
          multiline
          hint="Tell us about your character."
        />

        <Input label="Disabled field" disabled value="Saving…" />
      </div>
    );
  },
};

export const Panel: Story = {
  render: () => (
    <Card title="New story" style={{ maxWidth: 420 }}>
      <p style={{ padding: '0 24px 24px', margin: 0 }}>
        A place for characters and little adventures.
      </p>
    </Card>
  ),
};

export const AdaptiveContent: Story = {
  render: function AdaptiveContent() {
    const [open, setOpen] = useState(false);

    return (
      <AdaptiveDropdown
        isOpen={open}
        onShow={() => setOpen(true)}
        onClose={() => setOpen(false)}
        closeTitle="Close"
        trigger={<Button>Details</Button>}
      >
        <Card>Arbitrary content</Card>
      </AdaptiveDropdown>
    );
  },
};

export const ActionMenu: Story = {
  render: function ActionMenu() {
    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState('');

    return (
      <>
        <Menu
          isOpen={open}
          onShow={() => setOpen(true)}
          onClose={() => setOpen(false)}
          closeTitle="Close"
          trigger={<Button variant="ghost">Actions</Button>}
          items={[
            {
              id: 'edit',
              title: 'Edit',
              Icon: <IconPencil size={18} />,
              onClick: () => setSelected('Edited'),
            },
            {
              id: 'delete',
              title: 'Delete',
              Icon: <IconTrash size={18} />,
              color: 'error',
              disabled: true,
              onClick: () => setSelected('Deleted'),
            },
          ]}
        />
        <span>{selected}</span>
      </>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('button', { name: 'Actions' }));
    await expect(
      await screen.findByRole('button', { name: 'Delete' }),
    ).toBeDisabled();
    await userEvent.click(await screen.findByRole('button', { name: 'Edit' }));
    await expect(canvas.getByText('Edited')).toBeVisible();
  },
};

export const VirtualActionMenu: Story = {
  render: function VirtualActionMenu() {
    const [open, setOpen] = useState(false);
    const [anchor, setAnchor] = useState<VirtualElement | null>(null);

    return (
      <>
        <div
          style={{
            padding: 64,
            border: '1px dashed var(--color-border-default)',
          }}
          onContextMenu={(event) => {
            event.preventDefault();

            const { clientX, clientY } = event;

            setAnchor({
              getBoundingClientRect: () => new DOMRect(clientX, clientY, 0, 0),
            });
            setOpen(true);
          }}
        >
          Right-click to open the menu.
        </div>

        <Menu
          isOpen={open}
          virtualReference={anchor}
          closeTitle="Close"
          onClose={() => setOpen(false)}
          items={[
            {
              id: 'edit',
              title: 'Edit',
              Icon: <IconPencil size={18} />,
              onClick: () => setOpen(false),
            },
            {
              id: 'delete',
              title: 'Delete',
              color: 'error',
              Icon: <IconTrash size={18} />,
              onClick: () => setOpen(false),
            },
          ]}
        />
      </>
    );
  },
};

export const SharedListActionMenu: Story = {
  render: function SharedListActionMenu() {
    const { target, toggleMenu, closeMenu } = useItemMenu<string>();
    const [selected, setSelected] = useState('');

    return (
      <>
        <div style={{ display: 'grid', gap: 12, maxWidth: 320 }}>
          {['Moss', 'Fern', 'Willow'].map((name) => (
            <Button
              key={name}
              onClick={(event) => {
                event.stopPropagation();
                toggleMenu(name, event.currentTarget);
              }}
            >
              Actions for {name}
            </Button>
          ))}
        </div>

        <span>{selected}</span>
        <Menu
          isOpen={!!target}
          virtualReference={target?.trigger}
          onClose={closeMenu}
          closeTitle="Close"
          items={[
            {
              id: 'edit',
              title: `Edit ${target?.value}`,
              Icon: <IconPencil size={18} />,
              onClick: () => setSelected(`Edited ${target?.value}`),
            },
            {
              id: 'delete',
              title: `Delete ${target?.value}`,
              color: 'error',
              Icon: <IconTrash size={18} />,
              onClick: () => setSelected(`Deleted ${target?.value}`),
            },
          ]}
        />
      </>
    );
  },
};

export const Sheet: Story = {
  render: function Sheet() {
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>Open sheet</Button>
        <BottomSheet
          isOpen={open}
          onClose={close}
          header="Details"
          footer={
            <Button variant="subtle" onClick={close}>
              Done
            </Button>
          }
        >
          <p>Drag the handle down or tap outside to close.</p>
        </BottomSheet>
      </>
    );
  },
};

export const AvatarInitials: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
      <Avatar fallbackName="  ярослав" size="small" />
      <Avatar fallbackName="Alex" color="secondary" />
      <Avatar fallbackName="😭" size="large" />
      <Avatar fallbackName="👩🏽‍💻 Developer" color="secondary" />
      <Avatar fallbackName="🇷🇺" />
      <Avatar fallbackName="❤️" color="secondary" />
      <div style={{ width: 190 }}>
        <Avatar fallbackName="👨‍👩‍👧‍👦 Family" size="fluid" />
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    for (const initial of ['Я', 'A', '😭', '👩🏽‍💻', '🇷🇺', '❤️', '👨‍👩‍👧‍👦']) {
      await expect(canvas.getByText(initial)).toBeInTheDocument();
    }
  },
};
