'use client';

import { memo, useCallback } from 'react';
import {
  SheetBackdrop,
  type SheetContentProps,
  SheetOverlay,
  type SheetOverlayProps,
} from 'react-aria-components';

import { ModalPanel } from '@/components/Modal/components/ModalPanel';

interface Props extends Omit<
  SheetOverlayProps,
  'children' | 'className' | 'defaultOpen' | 'onOpenChange'
> {
  'aria-label': NonNullable<SheetContentProps['aria-label']>;
  children: React.ReactNode;
  className?: string;
  isOpen: NonNullable<SheetOverlayProps['isOpen']>;
  onClose: () => void;
}

const Component: React.FC<Props> = ({
  'aria-label': ariaLabel,
  children,
  className,
  onClose,
  ...sheetOverlayProps
}) => {
  const handleOpenChange = useCallback(
    (isOpen: boolean) => {
      if (!isOpen) {
        onClose();
      }
    },
    [onClose],
  );

  return (
    <SheetOverlay {...sheetOverlayProps} className="z-4" onOpenChange={handleOpenChange}>
      <SheetBackdrop className="bg-black/40" swipeAnimation="fade-in" />
      <ModalPanel aria-label={ariaLabel} className={className} onClose={onClose}>
        {children}
      </ModalPanel>
    </SheetOverlay>
  );
};

export const Modal = memo(Component);
