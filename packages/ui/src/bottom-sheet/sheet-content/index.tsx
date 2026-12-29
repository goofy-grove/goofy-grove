import { memo } from 'react';

import { useSheetDrag } from '../use-sheet-drag';

import type { SheetContentProps } from './types';

export const SheetContent = memo(
  function SheetContent({
    sheetRef,
    children,
    header,
    footer,
    onClose,
  }: SheetContentProps) {
    const dragHandlers = useSheetDrag(sheetRef, onClose);

    return (
      <>
        <div className="bottom-sheet__grip" {...dragHandlers}>
          <div className="bottom-sheet__handle" />
          {header && <div className="bottom-sheet__header">{header}</div>}
        </div>
        <div className="bottom-sheet__content">{children}</div>
        {footer && <div className="bottom-sheet__footer">{footer}</div>}
      </>
    );
  },
  // NOTE: Keep the last open layout until the closing transition finishes.
  (_, next) => !next.isOpen,
);
