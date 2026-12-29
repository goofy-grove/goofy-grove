import { useRef } from 'react';

import { MAX_SWIPE_THRESHOLD, SWIPE_HEIGHT_RATIO } from './constants';

import type { SheetDrag } from './types';
import type { PointerEvent, RefObject } from 'react';

export const useSheetDrag = (
  sheetRef: RefObject<HTMLDivElement | null>,
  onClose: () => void,
) => {
  const drag = useRef<SheetDrag | null>(null);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || event.button !== 0 || drag.current) {
      return;
    }

    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      pointerId: event.pointerId,
      startY: event.clientY,
      offset: 0,
    };
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const sheet = sheetRef.current;
    const current = drag.current;

    if (!sheet || current?.pointerId !== event.pointerId) {
      return;
    }

    current.offset = Math.max(0, event.clientY - current.startY);
    sheet.style.transition = 'none';
    sheet.style.setProperty('--bottom-sheet-offset', `${current.offset}px`);
  };

  const resetDrag = () => {
    drag.current = null;
    sheetRef.current?.style.removeProperty('transition');
    sheetRef.current?.style.removeProperty('--bottom-sheet-offset');
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const sheet = sheetRef.current;
    const current = drag.current;

    if (!sheet || current?.pointerId !== event.pointerId) {
      return;
    }

    const threshold = Math.min(
      MAX_SWIPE_THRESHOLD,
      sheet.offsetHeight * SWIPE_HEIGHT_RATIO,
    );

    resetDrag();

    if (current.offset >= threshold) {
      onClose();
    }
  };

  return {
    onPointerDown: handlePointerDown,
    onPointerMove: handlePointerMove,
    onPointerUp: handlePointerUp,
    onLostPointerCapture: resetDrag,
  };
};
