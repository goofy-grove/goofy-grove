import { IconArrowDown, IconLeaf, IconRefresh } from '@tabler/icons-react';
import { defaultRangeExtractor, useVirtualizer } from '@tanstack/react-virtual';
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { useTranslation } from 'react-i18next';

import { Button } from '@shared/ui';

import type { ChatHistoryProps } from './types';
import type { FC } from 'react';

import './styles.scss';

export const ChatHistory: FC<ChatHistoryProps> = ({
  messages,
  hasOlder = false,
  loadOlder,
  renderMessage,
  pinnedMessageIds = [],
  footer,
  empty,
}) => {
  const { t } = useTranslation('translation', { keyPrefix: 'chat' });
  const scroller = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [atBottom, setAtBottom] = useState(true);
  const fetching = useRef(false);
  const pinned = useRef(true);
  const initialized = useRef(false);
  const mounted = useRef(true);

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
    paddingStart: 56,
    anchorTo: 'end',
    followOnAppend: true,
    scrollEndThreshold: 64,
  });

  const virtualItems = virtualizer.getVirtualItems();

  useEffect(() => {
    mounted.current = true;

    return () => {
      mounted.current = false;
    };
  }, []);

  const requestOlder = async () => {
    if (fetching.current || !hasOlder || !loadOlder) {
      return;
    }

    pinned.current = false;
    fetching.current = true;
    setLoading(true);
    setError(false);

    try {
      await loadOlder();
    } catch {
      if (mounted.current) {
        setError(true);
      }
    } finally {
      fetching.current = false;

      if (mounted.current) {
        setLoading(false);
      }
    }
  };

  useLayoutEffect(() => {
    // TanStack preserves the visible keyed row across prepends and measurements.
    if (!initialized.current && messages.length) {
      initialized.current = true;
      virtualizer.scrollToEnd();
    }
  }, [messages.length, virtualizer]);

  useEffect(() => {
    const content = scroller.current?.firstElementChild;

    if (!content) {
      return;
    }

    const observer = new ResizeObserver(() => {
      if (pinned.current && scroller.current) {
        scroller.current.scrollTop = scroller.current.scrollHeight;
      }
    });

    observer.observe(content);

    return () => observer.disconnect();
  }, []);

  const onScroll = () => {
    const element = scroller.current;

    if (!element) {
      return;
    }

    const bottom =
      element.scrollHeight - element.scrollTop - element.clientHeight < 64;

    pinned.current = bottom;
    setAtBottom(bottom);

    if (element.scrollTop < 120 && !error && !loading) {
      void requestOlder();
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
            <div className="chat-history__status">
              {loading ? (
                <span role="status" className="chat-history__loader">
                  <IconLeaf size={18} />

                  {t('loading')}
                </span>
              ) : error ? (
                <span role="alert">
                  {t('history_error')}

                  <Button
                    size="compact"
                    variant="ghost"
                    type="button"
                    onClick={() => void requestOlder()}
                  >
                    <IconRefresh size={16} />

                    {t('retry')}
                  </Button>
                </span>
              ) : hasOlder ? (
                <Button
                  size="compact"
                  variant="ghost"
                  type="button"
                  onClick={() => void requestOlder()}
                >
                  {t('load_older')}
                </Button>
              ) : (
                <div className="chat-scene-divider">
                  <IconLeaf size={15} />

                  <span>{t('scene')}</span>
                </div>
              )}
            </div>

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
