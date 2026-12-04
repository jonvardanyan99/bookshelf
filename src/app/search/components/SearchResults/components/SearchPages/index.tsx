import { memo } from 'react';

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
      <Link href={getPageHref(query, currentPage - 1)} variant="outlined">
        Previous
      </Link>
    )}
    <Typography className="text-gray" variant="subtitle">
      Page {currentPage.toLocaleString('en-US')} of {pageCount.toLocaleString('en-US')}
    </Typography>
    {currentPage < pageCount && (
      <Link href={getPageHref(query, currentPage + 1)} variant="outlined">
        Next
      </Link>
    )}
  </nav>
);

export const SearchPages = memo(Component);
