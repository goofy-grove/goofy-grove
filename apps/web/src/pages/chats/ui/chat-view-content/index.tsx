import { IconLoader } from '@goofy-grove/ui';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useChatMessages } from '@pages/chats/model';
import { ChatComposer } from '@pages/chats/ui/chat-composer';
import { ChatEmpty } from '@pages/chats/ui/chat-empty';
import { ChatHeader } from '@pages/chats/ui/chat-header';
import { ChatHistory } from '@pages/chats/ui/chat-history';
import { ChatHistoryStatus } from '@pages/chats/ui/chat-history-status';
import { ChatMessage } from '@pages/chats/ui/chat-message';
import { ChatPageError } from '@pages/chats/ui/chat-page-error';
import { ChatPageStateLayout } from '@pages/chats/ui/chat-page-state-layout';
import { ChatSurface } from '@pages/chats/ui/chat-surface';

import { useChatNavigation } from '@entities/chat';

import { getApiErrorMessage } from '@shared/lib';

import type { ChatViewContentProps } from './types';
import type { JSONContent } from '@tiptap/react';

import './styles.scss';

export const ChatViewContent = ({
  uid,
  viewData,
  onBack,
}: ChatViewContentProps) => {
  const { t } = useTranslation();
  const { openEdit } = useChatNavigation();
  const [selectedPersonaId, setSelectedPersonaId] = useState('');
  const chatMessages = useChatMessages(uid, viewData.messageContext);

  const activePersona =
    viewData.myPersonas.find((persona) => persona.id === selectedPersonaId) ??
    viewData.myPersonas[0];

  const activePersonaId = activePersona?.id ?? '';

  const handleSend = async (content: JSONContent) => {
    if (!activePersona) {
      throw new Error('Persona is required');
    }

    await chatMessages.send(content, activePersona);
  };

  if (chatMessages.isLoading) {
    return (
      <ChatPageStateLayout>
        <IconLoader size={64} isAnimated />
      </ChatPageStateLayout>
    );
  }

  if (chatMessages.isError && !chatMessages.hasData) {
    return (
      <ChatPageError
        message={getApiErrorMessage(chatMessages.error, t)}
        onRetry={() => void chatMessages.refetch()}
        onBack={onBack}
      />
    );
  }

  return (
    <div className="chat-view-content">
      <ChatSurface>
        <ChatHeader
          avatarUid={viewData.avatarUid ?? undefined}
          title={viewData.title}
          onBack={onBack}
          onOptions={() => openEdit(uid)}
        />

        <ChatHistory
          messages={chatMessages.messages}
          renderMessage={(message) => <ChatMessage message={message} />}
          empty={<ChatEmpty />}
          top={
            <ChatHistoryStatus
              isLoading={chatMessages.isLoadingOlder}
              isError={chatMessages.isOlderError}
              hasOlder={chatMessages.hasOlder}
              onLoadOlder={() => void chatMessages.loadOlder()}
              onRetry={() => void chatMessages.retryLoadOlder()}
            />
          }
          onReachStart={() => void chatMessages.loadOlder()}
        />

        <ChatComposer
          personas={viewData.myPersonas}
          selectedId={activePersonaId}
          onPersonaChange={setSelectedPersonaId}
          onSend={handleSend}
        />
      </ChatSurface>
    </div>
  );
};
