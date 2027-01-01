import { useId } from 'react';
import { fn } from 'storybook/test';

import {
  PersonaForm,
  usePersonaDraft,
} from '@pages/main-layout/ui/persona-settings/persona-form';

import { FormActions } from '@shared/ui/form';

import type { Meta, StoryObj } from '@storybook/react-vite';

const Example = ({
  initialValues,
  isPending,
  submitLabel,
  onSubmit,
  onCancel,
  errorMessage,
}: {
  initialValues: { name: string; description: string };
  isPending: boolean;
  submitLabel: string;
  onSubmit: () => void;
  onCancel: () => void;
  errorMessage?: string;
}) => {
  const draft = usePersonaDraft();
  const formId = useId();

  return (
    <>
      <PersonaForm
        draft={draft}
        formId={formId}
        initialValues={initialValues}
        isPending={isPending}
        onSubmit={onSubmit}
      />
      <FormActions
        formId={formId}
        submitLabel={submitLabel}
        onCancel={onCancel}
        errorMessage={errorMessage}
        isPending={isPending}
      />
    </>
  );
};

const meta = {
  title: 'Forms/Persona',
  component: Example,
  args: {
    initialValues: { name: '', description: '' },
    isPending: false,
    submitLabel: 'Создать персону',
    onSubmit: fn(),
    onCancel: fn(),
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 920 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Example>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Create: Story = {};

export const Saving: Story = {
  args: {
    initialValues: { name: 'Мох', description: '' },
    isPending: true,
    submitLabel: 'Сохранить изменения',
  },
};

export const Error: Story = {
  args: {
    initialValues: { name: 'Мох', description: '' },
    errorMessage: 'Не удалось сохранить. Попробуйте ещё раз.',
  },
};
