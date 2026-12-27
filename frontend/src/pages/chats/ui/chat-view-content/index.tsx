import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useChatMessages } from '@pages/chats/model';
import { ChatComposer } from '@pages/chats/ui/chat-composer';
import { ChatEmpty } from '@pages/chats/ui/chat-empty';
import { ChatHeader } from '@pages/chats/ui/chat-header';
import { ChatHistory } from '@pages/chats/ui/chat-history';
import { ChatMessage } from '@pages/chats/ui/chat-message';
import { ChatPageError } from '@pages/chats/ui/chat-page-error';
import { ChatPageStateLayout } from '@pages/chats/ui/chat-page-state-layout';
import { ChatSurface } from '@pages/chats/ui/chat-surface';

import { getApiErrorMessage } from '@shared/api';
import { IconLoader } from '@shared/ui';

import type { ChatViewContentProps } from './types';
import type { JSONContent } from '@tiptap/react';

import './styles.scss';

export const ChatViewContent = ({
  uid,
  viewData,
  onBack,
}: ChatViewContentProps) => {
  const { t } = useTranslation();
  const [selectedPersonaId, setSelectedPersonaId] = useState('');
  const chatMessages = useChatMessages(uid, viewData.messageContext);

  const activePersona =
    viewData.myPersonas.find((persona) => persona.id === selectedPersonaId) ??
    viewData.myPersonas[0];

  const activePersonaId = activePersona?.id ?? '';

  const handleSend = (content: JSONContent) => {
    if (!activePersona) {
      throw new Error('Persona is required');
    }

    chatMessages.send(content, activePersona);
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
          users={viewData.users}
        />

        <ChatHistory
          messages={chatMessages.messages}
          hasOlder={chatMessages.hasOlder}
          loadOlder={chatMessages.loadOlder}
          renderMessage={(message) => (
            <ChatMessage message={message} onRetry={chatMessages.retry} />
          )}
          empty={<ChatEmpty />}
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
