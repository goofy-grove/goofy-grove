import { MessagePreview } from './message-preview';

import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'Chat/Messages',
  component: MessagePreview,
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 760 }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Read-only TipTap rendering with the same extensions as the composer. Persona identifies a human role; Character identifies the AI role. Only your own Persona messages offer editing.',
      },
    },
  },
} satisfies Meta<typeof MessagePreview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Character: Story = {};

export const YourPersona: Story = { args: { kind: 'persona' } };

export const OtherPersona: Story = { args: { kind: 'companion' } };

export const RichText: Story = { args: { rich: true } };

export const Failed: Story = { args: { kind: 'persona', failed: true } };
