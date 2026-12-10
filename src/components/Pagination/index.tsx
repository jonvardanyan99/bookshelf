import Image, { type StaticImageData } from 'next/image';
import { memo } from 'react';

import chevronLeftIcon from '@/assets/icons/chevron-left.svg';
import chevronRightIcon from '@/assets/icons/chevron-right.svg';
import { Link } from '@/components/Link';
import { Typography } from '@/components/Typography';
import { getRouteWithParams } from '@/utils/routes';

interface Props {
  'aria-label': string;
  currentPage: number;
  pageCount: number;
  route: Parameters<typeof getRouteWithParams>[0];
  searchParams?: Record<string, string>;
}

const Component: React.FC<Props> = ({
  'aria-label': ariaLabel,
  currentPage,
  pageCount,
  route,
  searchParams,
}) => {
  const previousPageHref = getRouteWithParams(route, {
    ...searchParams,
    page: String(currentPage - 1),
  });
  const nextPageHref = getRouteWithParams(route, {
    ...searchParams,
    page: String(currentPage + 1),
  });

  return (
    <nav aria-label={ariaLabel} className="mt-[24px] flex items-center gap-[16px]">
      {currentPage > 1 && (
        <Link className="gap-[8px]" href={previousPageHref} variant="outlined">
          <Image
            alt="Chevron left"
            className="size-[18px]"
            src={chevronLeftIcon as StaticImageData}
          />
          Previous
        </Link>
      )}
      <Typography className="text-gray" variant="subtitle">
        Page {currentPage.toLocaleString('en-US')} of {pageCount.toLocaleString('en-US')}
      </Typography>
      {currentPage < pageCount && (
        <Link className="gap-[8px]" href={nextPageHref} variant="outlined">
          Next
          <Image
            alt="Chevron right"
            className="size-[18px]"
            src={chevronRightIcon as StaticImageData}
          />
        </Link>
      )}
    </nav>
  );
};

export const Pagination = memo(Component);
