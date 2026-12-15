'use client';

import { clsx } from 'clsx';
import { memo, useCallback } from 'react';
import { type DialogProps, ModalOverlay, type ModalOverlayProps } from 'react-aria-components';

import { ModalPanel } from '@/components/Modal/components/ModalPanel';

export type ModalPosition = 'center' | 'right' | 'top';

interface Props extends Omit<
  ModalOverlayProps,
  'children' | 'className' | 'defaultOpen' | 'onOpenChange'
> {
  'aria-label': NonNullable<DialogProps['aria-label']>;
  children: React.ReactNode;
  className?: string;
  isOpen: NonNullable<ModalOverlayProps['isOpen']>;
  onClose: () => void;
  position: ModalPosition;
  role?: DialogProps['role'];
}

const CLASS_NAMES: Record<ModalPosition, string> = {
  center: 'items-center justify-center p-[12px]',
  right: 'justify-end',
  top: 'flex-col items-center p-[48px_12px_12px_12px]',
};

const Component: React.FC<Props> = ({
  'aria-label': ariaLabel,
  children,
  className,
  onClose,
  position,
  role,
  ...modalOverlayProps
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
    <ModalOverlay
      {...modalOverlayProps}
      className={clsx(
        CLASS_NAMES[position],
        'fixed inset-0 z-4 flex bg-black/40 transition-opacity data-entering:opacity-0 data-exiting:opacity-0',
      )}
      isDismissable
      onOpenChange={handleOpenChange}
    >
      <ModalPanel
        aria-label={ariaLabel}
        className={className}
        onClose={onClose}
        position={position}
        role={role}
      >
        {children}
      </ModalPanel>
    </ModalOverlay>
  );
};

export const Modal = memo(Component);
