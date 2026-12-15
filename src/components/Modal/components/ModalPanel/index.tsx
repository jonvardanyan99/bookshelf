'use client';

import { clsx } from 'clsx';
import Image, { type StaticImageData } from 'next/image';
import { memo, useCallback } from 'react';
import { usePreventScroll } from 'react-aria';
import { Dialog, type DialogProps, Modal } from 'react-aria-components';

import closeIcon from '@/assets/icons/x.svg';
import { Button } from '@/components/Button';
import type { ModalPosition } from '@/components/Modal';

interface Props {
  'aria-label': NonNullable<DialogProps['aria-label']>;
  children: React.ReactNode;
  className?: string;
  onClose: () => void;
  position: ModalPosition;
  role?: DialogProps['role'];
}

const CLASS_NAMES: Record<ModalPosition, string> = {
  center:
    'w-[400px] max-w-full rounded-[12px] border motion-safe:data-entering:scale-95 motion-safe:data-exiting:scale-95',
  right:
    'h-full w-[280px] border-l motion-safe:data-entering:translate-x-full motion-safe:data-exiting:translate-x-full',
  top: 'h-[560px] min-h-0 w-[640px] max-w-full rounded-[12px] border motion-safe:data-entering:scale-95 motion-safe:data-exiting:scale-95',
};

const Component: React.FC<Props> = ({
  'aria-label': ariaLabel,
  children,
  className,
  onClose,
  position,
  role,
}) => {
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
    <Modal
      className={clsx(
        className,
        CLASS_NAMES[position],
        'border-gray-light bg-white shadow-lifted transition-transform',
      )}
    >
      <Dialog
        aria-label={ariaLabel}
        className="flex h-full flex-col p-[12px]"
        onClick={handleCloseOnLinkClick}
        role={role}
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
      </Dialog>
    </Modal>
  );
};

export const ModalPanel = memo(Component);
