'use client';

import { clsx } from 'clsx';
import Image, { type StaticImageData } from 'next/image';
import { memo, useCallback } from 'react';
import {
  Sheet,
  SheetBackdrop,
  SheetContent,
  type SheetContentProps,
  SheetOverlay,
  type SheetOverlayProps,
} from 'react-aria-components';

import closeIcon from '@/assets/icons/x.svg';
import { Button } from '@/components/Button';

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

  const handleCloseOnLinkClick = useCallback(
    (event: React.MouseEvent<HTMLElement>) => {
      const isLinkClick = event.target instanceof Element && event.target.closest('a') !== null;

      if (isLinkClick) {
        onClose();
      }
    },
    [onClose],
  );

  return (
    <SheetOverlay {...sheetOverlayProps} className="z-4" onOpenChange={handleOpenChange}>
      <SheetBackdrop className="bg-black/40" swipeAnimation="fade-in" />
      <Sheet
        className={clsx(
          className,
          'border-gray-light bg-white shadow-lifted data-[position=right]:border-l',
        )}
      >
        <SheetContent aria-label={ariaLabel} className="p-[12px]" onClick={handleCloseOnLinkClick}>
          <Button
            aria-label="Close"
            className="mb-[16px] ml-auto"
            onClick={onClose}
            type="button"
            variant="icon"
          >
            <Image alt="Close" className="size-[20px]" src={closeIcon as StaticImageData} />
          </Button>
          {children}
        </SheetContent>
      </Sheet>
    </SheetOverlay>
  );
};

export const Modal = memo(Component);
