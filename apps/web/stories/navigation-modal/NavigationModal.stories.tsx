import {
  AdaptiveNavigation,
  Avatar,
  Button,
  Checkbox,
  ConfirmModal,
  Input,
  List,
  ListItem,
  useBreakpoint,
} from '@goofy-grove/ui';
import {
  IconChevronRight,
  IconPlus,
  IconTrash,
  IconTrees,
} from '@tabler/icons-react';
import { useState } from 'react';

import { candidates, sections, titles } from './constants';
import { useNavigationStack } from './use-navigation-stack';

import type { Screen } from './types';
import type { NavigationScreen } from '@goofy-grove/ui';
import type { Meta, StoryObj } from '@storybook/react-vite';

import './styles.scss';

const Example = () => {
  const [open, setOpen] = useState(true);
  const [confirming, setConfirming] = useState(false);
  const [members, setMembers] = useState(['Аня', 'Марк', 'Соня']);
  const [selected, setSelected] = useState<string[]>([]);
  const [query, setQuery] = useState('');
  const mobile = useBreakpoint('tablet-sm');
  const nav = useNavigationStack<Screen>('members');
  const current = nav.current;
  const parent = nav.stack.at(-2);

  const close = () => {
    setOpen(false);
    nav.reset();
  };

  const results = candidates.filter(
    (name) =>
      !members.includes(name) &&
      name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const subtitle = 'Там, где светятся грибы';

  const indicators = {
    members: members.length,
    characters: 3,
    general: 'Название и обложка',
  };

  const people =
    new Intl.PluralRules('ru').select(members.length) === 'few'
      ? 'человека'
      : 'человек';

  const screens: Record<
    Screen,
    Pick<NavigationScreen, 'body' | 'action' | 'footer'>
  > = {
    general: { body: subtitle },
    characters: { body: 'Лис, Сова, Ёж' },
    members: {
      action: (
        <Button
          leftIcon={<IconPlus size={18} />}
          onClick={() => {
            setSelected([]);
            setQuery('');

            if (nav.isHub) {
              nav.select('members', 'add');
            } else {
              nav.push('add');
            }
          }}
        >
          Добавить
        </Button>
      ),
      body: (
        <>
          <small>Участников в чате — {members.length}</small>
          {members.map((name) => (
            <div className="navigation-example__item" key={name}>
              {name}
            </div>
          ))}
        </>
      ),
    },
    add: {
      body: (
        <>
          <small>
            Найдите пользователей и отметьте тех, кого хотите пригласить.
          </small>
          <Input placeholder="Поиск" value={query} onChange={setQuery} />
          <small>Найдено — {results.length}</small>
          {results.map((name) => (
            <label key={name} className="navigation-example__item">
              {name}
              <Checkbox
                checked={selected.includes(name)}
                onChange={(checked) =>
                  setSelected((previous) =>
                    !checked
                      ? previous.filter((item) => item !== name)
                      : [...previous, name],
                  )
                }
              />
            </label>
          ))}
        </>
      ),
      footer: (
        <>
          <small>Новые участники сразу получат доступ к чату.</small>
          <Button
            disabled={!selected.length}
            leftIcon={<IconPlus size={18} />}
            onClick={() => {
              setMembers([...members, ...selected]);
              nav.back();
            }}
          >
            Добавить ({selected.length})
          </Button>
        </>
      ),
    },
  };

  return (
    <div className="navigation-example">
      {!open && <Button onClick={() => setOpen(true)}>Параметры чата</Button>}
      <AdaptiveNavigation
        layout="sections"
        isOpen={open}
        title="Параметры чата"
        subtitle={mobile && nav.isHub ? undefined : subtitle}
        onClose={close}
        onBack={nav.stack.length > (mobile ? 0 : 1) ? nav.back : undefined}
        isHub={nav.isHub}
        hubHeader={
          <div className="navigation-example__overview">
            <Avatar
              size="fluid"
              className="navigation-example__avatar"
              fallback={<IconTrees size={36} />}
            />
            <strong>{subtitle}</strong>
            <small>
              {members.length} {people} · 3 персонажа
            </small>
          </div>
        }
        navigation={
          mobile ? (
            <List>
              {sections.map((section) => (
                <ListItem
                  key={section}
                  indicator={indicators[section]}
                  rightIcon={<IconChevronRight size={18} />}
                  onClick={() => nav.select(section)}
                >
                  {titles[section]}
                </ListItem>
              ))}
            </List>
          ) : (
            <div className="navigation-example__links">
              {sections.map((section) => (
                <Button
                  key={section}
                  variant={
                    (nav.stack[0] ?? current) === section ? 'subtle' : 'ghost'
                  }
                  align="start"
                  onClick={() => nav.select(section)}
                >
                  {titles[section]}
                </Button>
              ))}
            </div>
          )
        }
        navigationFooter={
          <Button
            variant={mobile ? 'default' : 'ghost'}
            align="start"
            size={mobile ? 'large' : 'default'}
            color="error"
            leftIcon={<IconTrash size={16} />}
            onClick={() => setConfirming(true)}
          >
            Удалить чат
          </Button>
        }
        screen={{
          key: current,
          title: titles[current],
          parentTitle: parent && titles[parent],
          ...screens[current],
        }}
      />
      <ConfirmModal
        isOpen={confirming}
        title="Удалить чат?"
        message="Это действие нельзя отменить."
        confirmLabel="Удалить"
        cancelLabel="Отмена"
        onCancel={() => setConfirming(false)}
        onConfirm={() => {
          setConfirming(false);
          close();
        }}
      >
        {subtitle}
      </ConfirmModal>
    </div>
  );
};

export default {
  title: 'UI/AdaptiveNavigation',
  component: Example,
  parameters: { layout: 'fullscreen' },
  tags: ['!autodocs'],
} satisfies Meta<typeof Example>;
export const ChatSettings: StoryObj<typeof Example> = {};
