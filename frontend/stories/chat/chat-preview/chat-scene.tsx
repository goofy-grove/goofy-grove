import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import {
  CHAT_PAGE_SIZE,
  useMessageEditing,
  type ChatCharacter,
  type ChatMessageData,
} from '@pages/chats/model';
import {
  CharacterPanel,
  CharacterThinking,
  useCharacterReply,
} from '@pages/chats/ui/character-reply';
import { ChatComposer } from '@pages/chats/ui/chat-composer';
import { ChatEmpty } from '@pages/chats/ui/chat-empty';
import { ChatHeader } from '@pages/chats/ui/chat-header';
import { ChatHistory } from '@pages/chats/ui/chat-history';
import { ChatHistoryStatus } from '@pages/chats/ui/chat-history-status';
import { ChatMessage } from '@pages/chats/ui/chat-message';
import { ChatSurface } from '@pages/chats/ui/chat-surface';

import forest from '../assets/forest.svg';
import { createScene } from '../model';

import { getInitialMessages } from './initial-messages';

import type { ChatSceneProps } from './types';
import type { JSONContent } from '@tiptap/react';

export function ChatScene({ state, background }: ChatSceneProps) {
  const { t, i18n } = useTranslation('translation', { keyPrefix: 'chat' });
  const isEnglish = i18n.resolvedLanguage?.startsWith('en') ?? false;
  const scene = useMemo(() => createScene(isEnglish), [isEnglish]);

  const history = useMemo(
    () =>
      Array.from(
        { length: 250 },
        (_, index): ChatMessageData => ({
          ...scene.messages[index % scene.messages.length],
          id: `history-${index}`,
          time: `${String(10 + Math.floor(index / 60)).padStart(2, '0')}:${String(index % 60).padStart(2, '0')}`,
        }),
      ),
    [scene],
  );

  const historyMode = state === 'history' || state === 'history-error';
  const [oldest, setOldest] = useState(historyMode ? 200 : 0);
  const [isLoadingOlder, setIsLoadingOlder] = useState(false);
  const [isOlderError, setIsOlderError] = useState(false);

  const [messages, setMessages] = useState<ChatMessageData[]>(() =>
    getInitialMessages(state, history, scene.messages),
  );

  const characters = useMemo<ChatCharacter[]>(
    () => [
      { ...scene.character, kind: 'character', ownerId: 'me' },
      {
        id: 'owl',
        kind: 'character',
        name: isEnglish ? 'Owl' : 'Сова',
        initials: isEnglish ? 'O' : 'С',
        ownerId: 'sasha',
      },
    ],
    [isEnglish, scene.character],
  );

  const [selectedId, setSelectedId] = useState(scene.persona.id);

  const failOnce = useRef(state === 'history-error');
  const historyFetching = useRef(false);
  const historyFailed = useRef(false);
  const sequence = useRef(1000);
  const active = useRef(true);
  const isReadOnly = state === 'read-only';
  const messageEditing = useMessageEditing();

  useEffect(() => {
    active.current = true;

    return () => {
      active.current = false;
    };
  }, []);

  const generateReply = useCallback(
    async (characterId: string, signal: AbortSignal) => {
      const character = characters.find((item) => item.id === characterId);

      if (!character) {
        return;
      }

      await new Promise<void>((resolve, reject) => {
        const timer = window.setTimeout(resolve, 2200);

        signal.addEventListener(
          'abort',
          () => {
            window.clearTimeout(timer);
            reject(new Error('Character reply aborted'));
          },
          { once: true },
        );
      });

      if (signal.aborted) {
        return;
      }

      setMessages((current) => [
        ...current,
        {
          id: `reply-${sequence.current++}`,
          author: character,
          content: scene.reply,
          time: '21:08',
        },
      ]);
    },
    [characters, scene.reply],
  );

  const characterReply = useCharacterReply({
    characters,
    onGenerate: generateReply,
    initialGeneratingCharacterId:
      state === 'generating' ? scene.character.id : undefined,
  });

  const send = (content: JSONContent) => {
    const author = [scene.persona, scene.alternate].find(
      (persona) => persona.id === selectedId,
    );

    if (!author || characterReply.isGenerating) {
      return;
    }

    setMessages((current) => [
      ...current,
      { id: `local-${sequence.current++}`, author, content, time: '21:08' },
    ]);
    characterReply.trigger(characters[0].id);
  };

  const fetchOlder = async () => {
    if (historyFetching.current || oldest === 0) {
      return;
    }

    historyFetching.current = true;
    historyFailed.current = false;
    setIsLoadingOlder(true);
    setIsOlderError(false);

    try {
      await new Promise((resolve) => setTimeout(resolve, 900));

      if (!active.current) {
        return;
      }

      if (failOnce.current) {
        failOnce.current = false;
        throw new Error('Demo loading error');
      }

      const next = Math.max(0, oldest - CHAT_PAGE_SIZE);

      setMessages((current) => [...history.slice(next, oldest), ...current]);
      setOldest(next);
    } catch {
      if (active.current) {
        historyFailed.current = true;
        setIsOlderError(true);
      }
    } finally {
      historyFetching.current = false;

      if (active.current) {
        setIsLoadingOlder(false);
      }
    }
  };

  const loadOlder = async () => {
    if (historyFailed.current) {
      return;
    }

    await fetchOlder();
  };

  const retryLoadOlder = async () => {
    await fetchOlder();
  };

  const saveEdit = (id: string, content: JSONContent) => {
    setMessages((current) =>
      current.map((message) =>
        message.id === id ? { ...message, content, edited: true } : message,
      ),
    );
  };

  const renderMessage = (message: ChatMessageData) => (
    <ChatMessage
      message={message}
      edit={{
        editing: messageEditing.editingIds.includes(message.id),
        disabled: isReadOnly,
        onStartEdit: messageEditing.startEditing,
        onStopEdit: messageEditing.stopEditing,
        onSave: saveEdit,
      }}
    />
  );

  return (
    <ChatSurface backgroundUrl={background ? forest : undefined}>
      <ChatHeader
        title={t('title')}
        subtitle={t('subtitle')}
        users={[
          { id: 'me', name: t('you') },
          { id: 'sasha', name: isEnglish ? 'Sasha' : 'Саша' },
        ]}
      />

      <CharacterPanel
        characters={characters}
        generatingId={characterReply.generatingCharacterId}
        disabled={isReadOnly}
        onTrigger={characterReply.trigger}
      />

      <ChatHistory
        messages={messages}
        pinnedMessageIds={messageEditing.editingIds}
        renderMessage={renderMessage}
        empty={<ChatEmpty />}
        top={
          <ChatHistoryStatus
            isLoading={isLoadingOlder}
            isError={isOlderError}
            hasOlder={oldest > 0}
            onLoadOlder={() => void loadOlder()}
            onRetry={() => void retryLoadOlder()}
          />
        }
        onReachStart={() => void loadOlder()}
        footer={
          characterReply.generatingCharacter && (
            <CharacterThinking
              character={characterReply.generatingCharacter}
              onStop={characterReply.stop}
            />
          )
        }
      />

      <ChatComposer
        personas={[scene.persona, scene.alternate]}
        selectedId={selectedId}
        onPersonaChange={setSelectedId}
        onSend={send}
        blocked={characterReply.isGenerating}
        readOnly={isReadOnly}
      />
    </ChatSurface>
  );
}
