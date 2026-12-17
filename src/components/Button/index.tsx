'use client';

import { clsx } from 'clsx';
import { memo } from 'react';
import { useFormStatus } from 'react-dom';

import { Loader } from '@/components/Loader';

type ButtonType = 'button' | 'submit';

type Variant = 'ghost' | 'icon' | 'outlined' | 'primary';

const VARIANT_CLASS_NAMES: Record<Variant, string> = {
  ghost: 'hover:bg-gray-light active:text-primary',
  icon: 'hover:bg-gray-light active:text-primary',
  outlined:
    'border border-gray-light bg-white hover:border-gray hover:bg-beige active:bg-gray-light aria-pressed:border-primary aria-pressed:bg-beige',
  primary:
    'border border-primary bg-primary text-white shadow-raised hover:bg-secondary hover:shadow-lifted active:shadow-none',
};

const LOADER_CLASS_NAMES: Record<Variant, string> = {
  ghost: 'text-black',
  icon: 'text-black',
  outlined: 'text-black',
  primary: 'text-white',
};

interface Props extends React.ComponentProps<'button'> {
  type: ButtonType;
  variant: Variant;
}

const Component: React.FC<Props> = ({
  children,
  className,
  disabled,
  type,
  variant,
  ...buttonProps
}) => {
  const { pending } = useFormStatus();
  const isSubmitting = type === 'submit' && pending;

  return (
    <button
      {...buttonProps}
      aria-busy={isSubmitting}
      className={clsx(
        VARIANT_CLASS_NAMES[variant],
        className,
        'relative rounded-[8px] text-body whitespace-nowrap transition',
        {
          'flex size-[36px] items-center justify-center': variant === 'icon',
          'h-[36px] px-[16px]': variant !== 'icon',
          'text-transparent!': isSubmitting,
        },
      )}
      disabled={disabled === true || isSubmitting}
      type={type === 'submit' ? 'submit' : 'button'}
    >
      {children}
      {isSubmitting && <Loader className={clsx(LOADER_CLASS_NAMES[variant], 'absolute inset-0')} />}
    </button>
  );
};

export const Button = memo(Component);
