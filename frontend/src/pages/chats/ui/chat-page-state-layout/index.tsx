import type { PropsWithChildren } from 'react';

import './styles.scss';

export const ChatPageStateLayout = ({ children }: PropsWithChildren) => (
  <div className="chat-page-state-layout">
    <div className="chat-page-state-layout__content">{children}</div>
  </div>
);
