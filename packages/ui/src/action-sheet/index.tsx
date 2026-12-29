import { useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import { Button } from '../button';

import type { ActionSheetProps } from './types';

import './styles.scss';

export const ActionSheet = ({
  isOpen,
  children,
  closeTitle,
  onClose,
}: ActionSheetProps) => {
  const sheetRef = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(isOpen);

  if (isOpen && !isMounted) {
    setIsMounted(true);
  }

  useLayoutEffect(() => {
    if (isOpen || !isMounted) {
      return;
    }

    let cancelled = false;

    const transitions =
      sheetRef.current
        ?.getAnimations()
        .filter(
          (animation) =>
            animation instanceof CSSTransition &&
            animation.transitionProperty === 'transform',
        ) ?? [];

    void Promise.allSettled(
      transitions.map((animation) => animation.finished),
    ).then(() => {
      if (!cancelled) {
        setIsMounted(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [isOpen, isMounted]);

  const handleClose = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return createPortal(
    <div
      className={`action-sheet__wrapper ${isOpen ? 'action-sheet__wrapper--opened' : ''}`}
      onClick={handleClose}
    >
      <div
        ref={sheetRef}
        className={`action-sheet ${isOpen ? 'action-sheet--opened' : ''}`}
      >
        {isMounted && (
          <>
            <div className="action-sheet__content">{children}</div>

            {closeTitle && (
              <Button
                variant="subtle"
                className="action-sheet__close"
                onClick={onClose}
              >
                {closeTitle}
              </Button>
            )}
          </>
        )}
      </div>
    </div>,
    document.body,
  );
};
