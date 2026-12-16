'use client';

import { clsx } from 'clsx';
import Image, { type StaticImageData } from 'next/image';
import { memo, useCallback, useState } from 'react';

import eyeIcon from '@/assets/icons/eye.svg';
import eyeOffIcon from '@/assets/icons/eye-off.svg';
import { Button } from '@/components/Button';
import { Typography } from '@/components/Typography';

type InputType = 'email' | 'password' | 'text';

interface Props {
  autoComplete: string;
  className?: string;
  defaultValue?: string;
  errors?: string[];
  label: string;
  name: string;
  type: InputType;
}

const Component: React.FC<Props> = ({
  autoComplete,
  className,
  defaultValue,
  errors,
  label,
  name,
  type,
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handlePasswordVisibilityToggle = useCallback(() => {
    setIsPasswordVisible((isVisible) => !isVisible);
  }, []);

  const isPassword = type === 'password';

  const errorId = `${name}-error`;
  const hasErrors = errors !== undefined && errors.length > 0;

  return (
    <div className={clsx(className, 'flex flex-col gap-[4px]')}>
      <label className="w-fit" htmlFor={name}>
        <Typography className="text-subtitle! font-semibold" variant="caption">
          {label}
        </Typography>
      </label>
      <div className="relative">
        <input
          aria-describedby={hasErrors ? errorId : undefined}
          aria-invalid={hasErrors}
          autoCapitalize={isPassword ? 'none' : undefined}
          autoComplete={autoComplete}
          className={clsx(
            'h-[36px] w-full rounded-[8px] border border-gray-light bg-white text-body transition-colors hover:border-gray focus:border-2 focus:border-primary aria-invalid:border-error',
            isPassword ? 'p-[0_36px_0_12px] focus:p-[0_35px_0_11px]' : 'px-[12px] focus:px-[11px]',
          )}
          defaultValue={defaultValue}
          id={name}
          name={name}
          required
          spellCheck={isPassword ? false : undefined}
          type={isPasswordVisible ? 'text' : type}
        />
        {isPassword && (
          <Button
            aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
            className="absolute! top-[4px] right-[4px] size-[28px]!"
            onClick={handlePasswordVisibilityToggle}
            type="button"
            variant="icon"
          >
            <Image
              alt={isPasswordVisible ? 'Eye off' : 'Eye'}
              className="size-[18px]"
              src={(isPasswordVisible ? eyeOffIcon : eyeIcon) as StaticImageData}
            />
          </Button>
        )}
      </div>
      {hasErrors && (
        <Typography className="text-error" id={errorId} role="alert" variant="caption">
          {errors.join(' ')}
        </Typography>
      )}
    </div>
  );
};

export const TextField = memo(Component);
