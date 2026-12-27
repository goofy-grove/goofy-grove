import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useMessageEditing } from '@pages/chats/model';
import { ChatMessage } from '@pages/chats/ui/chat-message';

import { createScene } from '../model';

import type { MessagePreviewProps } from './types';
import type { JSONContent } from '@tiptap/react';

export function MessagePreview({
  kind = 'character',
  rich = false,
  failed = false,
}: MessagePreviewProps) {
  const { i18n } = useTranslation();
  const isEnglish = i18n.resolvedLanguage?.startsWith('en') ?? false;
  const scene = createScene(isEnglish);
  const [edited, setEdited] = useState<JSONContent>();
  const [retried, setRetried] = useState(false);
  const messageEditing = useMessageEditing();

  const message =
    scene.messages[kind === 'persona' ? 1 : kind === 'companion' ? 2 : 0];

  return (
    <ChatMessage
      message={{
        ...message,
        content: edited ?? (rich ? scene.rich : message.content),
        edited: !!edited,
        status: failed && !retried ? 'failed' : 'sent',
      }}
      onRetry={() => setRetried(true)}
      edit={{
        editing: messageEditing.editingIds.includes(message.id),
        onStartEdit: messageEditing.startEditing,
        onStopEdit: messageEditing.stopEditing,
        onSave: (_, content) => setEdited(content),
      }}
    />
  );
}
