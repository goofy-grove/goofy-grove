import type { ChatSurfaceProps, ChatSurfaceStyle } from './types';
import type { FC } from 'react';

import './styles.scss';

export const ChatSurface: FC<ChatSurfaceProps> = ({
  backgroundUrl,
  children,
}) => {
  const style: ChatSurfaceStyle | undefined = backgroundUrl
    ? {
        '--chat-surface-image': `url(${JSON.stringify(backgroundUrl)})`,
      }
    : undefined;

  return (
    <section
      className={`chat-surface ${backgroundUrl ? 'chat-surface--background' : ''}`}
      style={style}
    >
      <div className="chat-surface__chat">{children}</div>
    </section>
  );
};
