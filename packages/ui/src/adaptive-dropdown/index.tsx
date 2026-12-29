import { BottomSheet } from '../bottom-sheet';
import { Button } from '../button';
import { Dropdown } from '../dropdown';
import { useBreakpoint } from '../hooks';

import type { AdaptiveDropdownProps } from './types';
import type { MouseEvent } from 'react';

export const AdaptiveDropdown = ({
  closeTitle,
  sheetHeader,
  sheetFooter,
  onClose,
  ...props
}: AdaptiveDropdownProps) => {
  const isMobile = useBreakpoint('mobile-sm');

  if (!isMobile) {
    return <Dropdown {...props} onHide={onClose} />;
  }

  const { trigger, virtualReference, isOpen, onShow, children } = props;

  const handleTriggerClick = (event: MouseEvent<HTMLDivElement>) => {
    event.stopPropagation();
    event.preventDefault();

    if (isOpen) {
      onClose();
    } else {
      onShow?.();
    }
  };

  return (
    <>
      {!virtualReference && trigger && (
        <div
          className="adaptive-dropdown__trigger"
          onClick={handleTriggerClick}
        >
          {trigger}
        </div>
      )}
      <BottomSheet
        isOpen={isOpen}
        header={sheetHeader}
        footer={
          sheetFooter ??
          (closeTitle && (
            <Button variant="subtle" onClick={onClose}>
              {closeTitle}
            </Button>
          ))
        }
        onClose={onClose}
      >
        {children}
      </BottomSheet>
    </>
  );
};
