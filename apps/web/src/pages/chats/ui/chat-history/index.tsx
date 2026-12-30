import { Button } from '@goofy-grove/ui';
import { IconArrowDown } from '@tabler/icons-react';
import { defaultRangeExtractor, useVirtualizer } from '@tanstack/react-virtual';
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { useTranslation } from 'react-i18next';

import type { ChatHistoryProps } from './types';
import type { FC } from 'react';

import './styles.scss';

export const ChatHistory: FC<ChatHistoryProps> = ({
  messages,
  renderMessage,
  pinnedMessageIds = [],
  footer,
  empty,
  top,
  onReachStart,
}) => {
  const { t } = useTranslation('translation', { keyPrefix: 'chat' });
  const scroller = useRef<HTMLDivElement>(null);
  const [atBottom, setAtBottom] = useState(true);
  const pinned = useRef(true);
  const initialized = useRef(false);
  const previousFirstId = useRef(messages[0]?.id);

  const getItemKey = useCallback(
    (index: number) => messages[index].id,
    [messages],
  );

  const virtualizer = useVirtualizer({
    count: messages.length,
    getScrollElement: () => scroller.current,
    estimateSize: () => 230,
    getItemKey,
    overscan: 4,
    rangeExtractor: (range) =>
      [
        ...new Set([
          ...defaultRangeExtractor(range),
          ...pinnedMessageIds
            .map((id) => messages.findIndex((message) => message.id === id))
            .filter((index) => index >= 0),
        ]),
      ].sort((a, b) => a - b),
    paddingStart: top ? 56 : 0,
    anchorTo: 'end',
    followOnAppend: true,
    scrollEndThreshold: 64,
  });

  const virtualItems = virtualizer.getVirtualItems();

  useLayoutEffect(() => {
    const previousFirst = previousFirstId.current;
    const currentFirst = messages[0]?.id;

    if (
      previousFirst &&
      currentFirst &&
      previousFirst !== currentFirst &&
      messages.some((message) => message.id === previousFirst)
    ) {
      pinned.current = false;
    }

    previousFirstId.current = currentFirst;
  }, [messages]);

  useLayoutEffect(() => {
    // TanStack preserves the visible keyed row across prepends and measurements.
    if (!initialized.current && messages.length) {
      initialized.current = true;
      virtualizer.scrollToEnd();
    }
  }, [messages.length, virtualizer]);

  useEffect(() => {
    const element = scroller.current;
    const content = element?.firstElementChild;

    if (!element || !content) {
      return;
    }

    const observer = new ResizeObserver(() => {
      if (pinned.current) {
        virtualizer.scrollToEnd();

        return;
      }

      const bottom =
        element.scrollHeight - element.scrollTop - element.clientHeight < 64;

      setAtBottom(bottom);
    });

    observer.observe(content);
    observer.observe(element);

    return () => observer.disconnect();
  }, [virtualizer]);

  const onScroll = () => {
    const element = scroller.current;

    if (!element) {
      return;
    }

    const bottom =
      element.scrollHeight - element.scrollTop - element.clientHeight < 64;

    pinned.current = bottom;
    setAtBottom(bottom);

    if (element.scrollTop < 120) {
      onReachStart?.();
    }
  };

  return (
    <div className="chat-history">
      <div
        ref={scroller}
        className="chat-history__scroller scrollbar"
        role="region"
        aria-label={t('load_older')}
        tabIndex={0}
        onScroll={onScroll}
      >
        <div className="chat-history__content">
          <div
            className="chat-history__spacer"
            style={{ height: virtualizer.getTotalSize() }}
          >
            {top}

            {virtualItems.map((row) => (
              <div
                key={row.key}
                ref={virtualizer.measureElement}
                data-index={row.index}
                data-message-id={messages[row.index].id}
                className="chat-history__row"
                style={{ transform: `translateY(${row.start}px)` }}
              >
                {renderMessage(messages[row.index])}
              </div>
            ))}
          </div>

          {messages.length === 0 && empty}

          {footer}
        </div>
      </div>

      {!atBottom && (
        <Button
          size="compact"
          variant="ghost"
          type="button"
          className="chat-history__jump"
          onClick={() => {
            pinned.current = true;
            virtualizer.scrollToEnd();
            scroller.current?.scrollTo({ top: scroller.current.scrollHeight });
            setAtBottom(true);
          }}
        >
          <IconArrowDown size={16} />

          {t('latest')}
        </Button>
      )}
    </div>
  );
};
