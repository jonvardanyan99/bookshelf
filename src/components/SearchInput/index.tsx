import { clsx } from 'clsx';
import Image, { type StaticImageData } from 'next/image';
import { memo } from 'react';

import searchIcon from '@/assets/icons/search.svg';

type Props = Omit<React.ComponentProps<'input'>, 'type'>;

const Component: React.FC<Props> = ({ className, ...inputProps }) => (
  <div className={clsx(className, 'flex items-center gap-[8px]')}>
    <Image alt="Magnifying glass" className="size-[18px]" src={searchIcon as StaticImageData} />
    <input
      {...inputProps}
      className="h-[36px] min-w-0 flex-1 rounded-[8px] border border-gray-light bg-white px-[12px] text-body transition-colors placeholder:text-gray hover:border-gray focus:border-2 focus:border-primary focus:px-[11px]"
      type="search"
    />
  </div>
);

export const SearchInput = memo(Component);
