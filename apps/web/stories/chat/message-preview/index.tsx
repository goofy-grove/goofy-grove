import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useMessageEditing } from '@pages/chats/model';
import { ChatMessage } from '@pages/chats/ui/chat-message';

import { createScene } from '../model';

import type { MessagePreviewProps } from './types';
import type { JSONContent } from '@tiptap/react';

const getMessageIndex = (kind: MessagePreviewProps['kind']) => {
  if (kind === 'persona') {
    return 1;
  }

  if (kind === 'companion') {
    return 2;
  }

  return 0;
};

export function MessagePreview({
  kind = 'character',
  rich = false,
}: MessagePreviewProps) {
  const { i18n } = useTranslation();
  const isEnglish = i18n.resolvedLanguage?.startsWith('en') ?? false;
  const scene = createScene(isEnglish);
  const [edited, setEdited] = useState<JSONContent>();
  const messageEditing = useMessageEditing();

  const message = scene.messages[getMessageIndex(kind)];

  return (
    <ChatMessage
      message={{
        ...message,
        content: edited ?? (rich ? scene.rich : message.content),
        edited: !!edited,
      }}
      edit={{
        editing: messageEditing.editingIds.includes(message.id),
        onStartEdit: messageEditing.startEditing,
        onStopEdit: messageEditing.stopEditing,
        onSave: (_, content) => setEdited(content),
      }}
    />
  );
}
