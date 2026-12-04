'use client';

import Image, { type StaticImageData } from 'next/image';
import { memo } from 'react';

import searchIcon from '@/assets/icons/search.svg';
import { Button } from '@/components/Button';

interface Props {
  onClick: () => void;
}

const Component: React.FC<Props> = ({ onClick }) => (
  <Button
    aria-haspopup="dialog"
    className="flex w-full items-center gap-[8px]"
    onClick={onClick}
    type="button"
    variant="outlined"
  >
    <Image alt="Magnifying glass" className="size-[18px]" src={searchIcon as StaticImageData} />
    Search
  </Button>
);

export const SearchButton = memo(Component);
