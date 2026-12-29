import { useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import { SheetContent } from './sheet-content';

import type { BottomSheetProps } from './types';

import './styles.scss';

export const BottomSheet = (props: BottomSheetProps) => {
  const { isOpen, onClose } = props;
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
      className={`bottom-sheet__wrapper ${isOpen ? 'bottom-sheet__wrapper--opened' : ''}`}
      onClick={handleClose}
    >
      <div
        ref={sheetRef}
        className={`bottom-sheet ${isOpen ? 'bottom-sheet--opened' : ''}`}
      >
        {isMounted && <SheetContent {...props} sheetRef={sheetRef} />}
      </div>
    </div>,
    document.body,
  );
};
