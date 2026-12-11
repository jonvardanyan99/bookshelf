import { memo } from 'react';

import { EmptyData } from '@/components/EmptyData';
import { Pagination } from '@/components/Pagination';
import { SearchResultCard } from '@/components/SearchResultCard';
import { ServerToast } from '@/components/ServerToast';
import { Typography } from '@/components/Typography';
import { ROUTES } from '@/constants/routes';
import { SEARCH_QUERY_PARAM, SEARCH_TYPE_PARAM } from '@/constants/search';
import { BOOK_SEARCH_TYPE } from '@/constants/searchTypes';
import { TOAST_ERROR_MESSAGES } from '@/constants/toasts';
import { searchWorksByText } from '@/services/openLibraryApi/search';
import type { SearchWorksByTextVariables } from '@/services/openLibraryApi/search/types';

const RESULTS_PER_PAGE = 20;

interface Props {
  currentPage: SearchWorksByTextVariables['page'];
  query: SearchWorksByTextVariables['query'];
}

const Component: React.FC<Props> = async ({ currentPage, query }) => {
  const searchResult = await searchWorksByText({
    limit: RESULTS_PER_PAGE,
    page: currentPage,
    query,
  });

  if (searchResult.status === 422) {
    return <EmptyData />;
  }

  if (!searchResult.data) {
    return <ServerToast message={TOAST_ERROR_MESSAGES.openLibraryUnavailable} type="error" />;
  }

  const books = searchResult.data.docs;

  if (books.length === 0) {
    return <EmptyData />;
  }

  const bookCount = searchResult.data.numFound;
  const pageCount = Math.ceil(bookCount / RESULTS_PER_PAGE);
  const paginationSearchParams = {
    [SEARCH_QUERY_PARAM]: query,
    [SEARCH_TYPE_PARAM]: BOOK_SEARCH_TYPE.slug,
  };

  return (
    <div className="animate-fade-in">
      <Typography className="mb-[12px] wrap-anywhere text-gray" variant="subtitle">
        {bookCount.toLocaleString('en-US')} {bookCount === 1 ? 'book' : 'books'} found for “{query}”
      </Typography>
      <ul className="grid gap-[16px] md:grid-cols-2">
        {books.map((book) => (
          <SearchResultCard book={book} key={book.key} />
        ))}
      </ul>
      {pageCount > 1 && (
        <Pagination
          aria-label="Book result pages"
          currentPage={currentPage}
          pageCount={pageCount}
          route={ROUTES.search}
          searchParams={paginationSearchParams}
        />
      )}
    </div>
  );
};

export const BookResults = memo(Component);
