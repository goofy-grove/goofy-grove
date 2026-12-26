import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import {
  toChatMessage,
  toSendMessage,
  useChatViewData,
  useMessagesQuery,
  useSendMessageMutation,
} from '@pages/chats/model';
import { ChatView } from '@pages/chats/ui/chat-view';

import { getApiErrorMessage } from '@shared/api';

import type { ChatViewPageProps } from './types';
import type { JSONContent } from '@tiptap/react';

export const ChatViewPage = ({ uid }: ChatViewPageProps) => {
  const { t } = useTranslation();
  const [selectedPersonaId, setSelectedPersonaId] = useState('');

  const {
    title,
    avatarUid,
    users,
    characters,
    myPersonas,
    currentUserUid,
    messageContext,
  } = useChatViewData(uid);

  const sendMessage = useSendMessageMutation();
  const { data, fetchNextPage, hasNextPage } = useMessagesQuery(uid);

  const activePersonaId = myPersonas.some(
    (persona) => persona.id === selectedPersonaId,
  )
    ? selectedPersonaId
    : (myPersonas[0]?.id ?? '');

  const handleLoadOlder = async () => {
    await fetchNextPage();
  };

  const handleSend = async (content: JSONContent) => {
    if (!activePersonaId) {
      throw new Error('Persona is required');
    }

    await sendMessage.mutateAsync({
      chatUid: uid,
      payload: toSendMessage(content, {
        kind: 'persona',
        uid: activePersonaId,
      }),
    });
  };

  const messages = data?.pages
    .slice()
    .reverse()
    .map((page) =>
      page.messages.map((message) => toChatMessage(message, messageContext)),
    )
    .flat();

  return (
    <div
      className="chat-view-page"
      style={{
        height: '100%',
        display: 'flex',
        maxHeight: '100%',
        overflow: 'hidden',
      }}
    >
      <ChatView
        avatarUid={avatarUid ?? undefined}
        title={title}
        users={users}
        currentUserId={currentUserUid}
        characters={characters}
        myPersonas={myPersonas}
        selectedPersonaId={activePersonaId}
        messages={messages || []}
        onPersonaChange={setSelectedPersonaId}
        onSend={handleSend}
        onTriggerCharacter={() => {}}
        onEditCharacter={() => {}}
        notice={
          sendMessage.isError
            ? getApiErrorMessage(sendMessage.error, t)
            : undefined
        }
        hasOlder={hasNextPage}
        loadOlder={handleLoadOlder}
      />
    </div>
  );
};
