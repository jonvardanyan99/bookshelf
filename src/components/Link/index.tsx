import { clsx } from 'clsx';
import NextLink from 'next/link';
import { memo } from 'react';

type LinkVariant = 'ghost' | 'inline' | 'outlined' | 'plain' | 'primary';

const CLASS_NAMES: Record<LinkVariant, string> = {
  ghost: 'hover:bg-gray-light active:text-primary',
  inline: 'text-primary underline transition-colors hover:text-secondary',
  outlined:
    'border border-gray-light bg-white hover:border-gray hover:bg-beige active:bg-gray-light aria-[current=true]:border-primary aria-[current=true]:bg-beige',
  plain: '',
  primary:
    'border border-primary bg-primary text-white shadow-raised hover:bg-secondary hover:shadow-lifted active:shadow-none',
};

interface Props extends React.ComponentProps<typeof NextLink> {
  variant: LinkVariant;
}

const Component: React.FC<Props> = ({ className, variant, ...linkProps }) => {
  const isButtonLook = variant === 'ghost' || variant === 'outlined' || variant === 'primary';

  return (
    <NextLink
      className={clsx(CLASS_NAMES[variant], className, {
        'inline-flex h-[36px] items-center rounded-[8px] px-[16px] text-body whitespace-nowrap transition':
          isButtonLook,
      })}
      {...linkProps}
    />
  );
};

export const Link = memo(Component);
