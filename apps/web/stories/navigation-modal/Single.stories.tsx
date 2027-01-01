import { AdaptiveNavigation, Button, Input } from '@goofy-grove/ui';
import { useState } from 'react';

import { useNavigationStack } from './use-navigation-stack';

import type { Meta, StoryObj } from '@storybook/react-vite';

const SingleExample = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [name, setName] = useState('Лесной хранитель');
  const [description, setDescription] = useState('');

  const navigationStack = useNavigationStack<'general' | 'description'>(
    'general',
  );

  const isDescriptionScreen = navigationStack.current === 'description';

  const close = () => {
    navigationStack.reset();
    setIsOpen(false);
  };

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Открыть персонажа</Button>
      <AdaptiveNavigation
        layout="single"
        isOpen={isOpen}
        title="Персонаж"
        onClose={close}
        onBack={isDescriptionScreen ? navigationStack.back : undefined}
        screen={
          isDescriptionScreen
            ? {
                key: 'description',
                title: 'Описание',
                body: (
                  <Input
                    multiline
                    label="Описание персонажа"
                    value={description}
                    onChange={setDescription}
                  />
                ),
                action: <Button onClick={navigationStack.back}>Готово</Button>,
              }
            : {
                key: 'general',
                title: 'Персонаж',
                body: (
                  <>
                    <Input label="Имя" value={name} onChange={setName} />
                    <Button
                      variant="subtle"
                      onClick={() => navigationStack.push('description')}
                    >
                      Изменить описание
                    </Button>
                    <p>{description}</p>
                  </>
                ),
                footer: <Button onClick={close}>Закрыть</Button>,
              }
        }
      />
    </>
  );
};

export default {
  title: 'UI/AdaptiveNavigation/Single',
  component: SingleExample,
  tags: ['!autodocs'],
} satisfies Meta<typeof SingleExample>;
export const Character: StoryObj<typeof SingleExample> = {};
