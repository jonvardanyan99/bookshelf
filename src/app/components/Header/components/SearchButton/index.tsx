'use client';

import Image, { type StaticImageData } from 'next/image';
import { memo, useCallback } from 'react';

import searchIcon from '@/assets/icons/search.svg';
import { Button } from '@/components/Button';

const Component: React.FC = () => {
  const handleClick = useCallback(() => {
    // Not implemented yet
  }, []);

  return (
    <Button
      className="flex w-full items-center gap-[8px]"
      onClick={handleClick}
      type="button"
      variant="outlined"
    >
      <Image alt="Magnifying glass" className="size-[18px]" src={searchIcon as StaticImageData} />
      Search
    </Button>
  );
};

export const SearchButton = memo(Component);
