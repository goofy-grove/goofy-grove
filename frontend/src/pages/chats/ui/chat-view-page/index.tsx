import {
  toChatMessage,
  useChatViewData,
  useMessagesQuery,
} from '@pages/chats/model';
import { ChatView } from '@pages/chats/ui/chat-view';

import type { ChatViewPageProps } from './types';

export const ChatViewPage = ({ uid }: ChatViewPageProps) => {
  const {
    title,
    avatarUid,
    users,
    characters,
    myPersonas,
    currentUserUid,
    messageContext,
  } = useChatViewData(uid);

  const { data, fetchNextPage, hasNextPage } = useMessagesQuery(uid);

  const handleLoadOlder = async () => {
    await fetchNextPage();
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
        selectedPersonaId={myPersonas[0]?.id ?? ''}
        messages={messages || []}
        onPersonaChange={() => {}}
        onSend={() => {}}
        onTriggerCharacter={() => {}}
        onEditCharacter={() => {}}
        hasOlder={hasNextPage}
        loadOlder={handleLoadOlder}
      />
    </div>
  );
};
