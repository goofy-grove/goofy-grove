import type { BottomSheetProps } from '../types';
import type { RefObject } from 'react';

export type SheetContentProps = BottomSheetProps & {
  sheetRef: RefObject<HTMLDivElement | null>;
};
