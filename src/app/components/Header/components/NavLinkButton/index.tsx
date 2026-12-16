'use client';

import { memo, useCallback } from 'react';

import { Button } from '@/components/Button';

interface Props {
  children: React.ReactNode;
}

const Component: React.FC<Props> = ({ children }) => {
  const handleClick = useCallback(() => {
    // Not implemented yet
  }, []);

  return (
    <Button
      className="flex items-center gap-[8px] px-[12px]!"
      onClick={handleClick}
      type="button"
      variant="ghost"
    >
      {children}
    </Button>
  );
};

export const NavLinkButton = memo(Component);
