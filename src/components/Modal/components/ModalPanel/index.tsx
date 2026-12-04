'use client';

import { clsx } from 'clsx';
import Image, { type StaticImageData } from 'next/image';
import { memo, useCallback } from 'react';
import { usePreventScroll } from 'react-aria';
import { Sheet, SheetContent, type SheetContentProps } from 'react-aria-components';

import closeIcon from '@/assets/icons/x.svg';
import { Button } from '@/components/Button';

interface Props {
  'aria-label': NonNullable<SheetContentProps['aria-label']>;
  children: React.ReactNode;
  className?: string;
  onClose: () => void;
}

const Component: React.FC<Props> = ({ 'aria-label': ariaLabel, children, className, onClose }) => {
  usePreventScroll();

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
    <Sheet
      className={clsx(
        className,
        'border-gray-light bg-white shadow-lifted data-[position=right]:border-l data-[position=top]:mt-[48px] data-[position=top]:mb-[12px] data-[position=top]:min-h-0 data-[position=top]:max-w-[calc(100%-24px)] data-[position=top]:rounded-[12px] data-[position=top]:border',
      )}
    >
      <SheetContent
        aria-label={ariaLabel}
        className="flex h-full flex-col p-[12px]"
        onClick={handleCloseOnLinkClick}
      >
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
  );
};

export const ModalPanel = memo(Component);
