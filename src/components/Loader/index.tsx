import { clsx } from 'clsx';
import { memo } from 'react';

import type { ComponentSize } from '@/types/models';

const SIZE_CLASS_NAMES: Record<ComponentSize, string> = {
  large: 'size-[32px]',
  medium: 'size-[24px]',
  small: 'size-[16px]',
};

interface Props {
  className?: string;
  size?: ComponentSize;
}

const Component: React.FC<Props> = ({ className, size = 'small' }) => (
  <div
    aria-label="Loading"
    className={clsx(className, 'flex items-center justify-center', {
      'py-[144px]': size === 'large',
    })}
    role="status"
  >
    <div
      className={clsx(
        SIZE_CLASS_NAMES[size],
        'animate-spin rounded-full border-2 border-current border-t-transparent',
      )}
    />
  </div>
);

export const Loader = memo(Component);
