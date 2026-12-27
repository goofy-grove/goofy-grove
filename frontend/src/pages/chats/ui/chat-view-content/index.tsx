import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useChatMessages } from '@pages/chats/model';
import { ChatPageError } from '@pages/chats/ui/chat-page-error';
import { ChatPageStateLayout } from '@pages/chats/ui/chat-page-state-layout';
import { ChatView } from '@pages/chats/ui/chat-view';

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
      <ChatView
        avatarUid={viewData.avatarUid ?? undefined}
        title={viewData.title}
        users={viewData.users}
        currentUserId={viewData.currentUserUid}
        characters={viewData.characters}
        myPersonas={viewData.myPersonas}
        selectedPersonaId={activePersonaId}
        messages={chatMessages.messages}
        onPersonaChange={setSelectedPersonaId}
        onSend={handleSend}
        onRetry={chatMessages.retry}
        onTriggerCharacter={() => {}}
        onEditCharacter={() => {}}
        hasOlder={chatMessages.hasOlder}
        loadOlder={chatMessages.loadOlder}
      />
    </div>
  );
};
