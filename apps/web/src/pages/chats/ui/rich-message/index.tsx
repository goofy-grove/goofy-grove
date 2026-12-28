import { EditorContent, useEditor } from '@tiptap/react';
import { useEffect, useMemo } from 'react';

import { richTextExtensions } from '@pages/chats/lib';

import type { RichMessageProps } from './types';
import type { FC } from 'react';

import '@pages/chats/ui/rich-text/styles.scss';

export const RichMessage: FC<RichMessageProps> = ({ content }) => {
  const extensions = useMemo(() => richTextExtensions({ readOnly: true }), []);

  const editor = useEditor({
    extensions,
    content,
    editable: false,
    editorProps: { attributes: { class: 'chat-rich-text', tabindex: '-1' } },
  });

  useEffect(() => {
    if (!editor || editor.isDestroyed) {
      return;
    }

    const nextDocument = editor.schema.nodeFromJSON(content);

    if (!editor.state.doc.eq(nextDocument)) {
      editor.commands.setContent(content, { emitUpdate: false });
    }
  }, [editor, content]);

  return <EditorContent editor={editor} className="chat-message__document" />;
};
