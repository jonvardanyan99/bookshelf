import Image, { type StaticImageData } from 'next/image';
import { memo } from 'react';

import chevronLeftIcon from '@/assets/icons/chevron-left.svg';
import chevronRightIcon from '@/assets/icons/chevron-right.svg';
import { Link } from '@/components/Link';
import { Typography } from '@/components/Typography';
import { ROUTES } from '@/constants/routes';
import { SEARCH_QUERY_PARAM } from '@/constants/search';
import { getRouteWithParams } from '@/utils/routes';

const getPageHref = (query: string, page: number) =>
  getRouteWithParams(ROUTES.search, { page: String(page), [SEARCH_QUERY_PARAM]: query });

interface Props {
  currentPage: number;
  pageCount: number;
  query: string;
}

const Component: React.FC<Props> = ({ currentPage, pageCount, query }) => (
  <nav aria-label="Search result pages" className="mt-[24px] flex items-center gap-[16px]">
    {currentPage > 1 && (
      <Link className="gap-[8px]" href={getPageHref(query, currentPage - 1)} variant="outlined">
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
      <Link className="gap-[8px]" href={getPageHref(query, currentPage + 1)} variant="outlined">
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

export const SearchPages = memo(Component);
