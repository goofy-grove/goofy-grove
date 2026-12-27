import { ChatScene } from './chat-scene';

import type { ChatPreviewProps } from './types';

export function ChatPreview({
  state = 'conversation',
  background = false,
}: ChatPreviewProps) {
  return <ChatScene key={state} state={state} background={background} />;
}
