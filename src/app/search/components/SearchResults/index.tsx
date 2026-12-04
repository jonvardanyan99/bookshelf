import { memo } from 'react';

import { SearchPages } from '@/app/search/components/SearchResults/components/SearchPages';
import { EmptyData } from '@/components/EmptyData';
import { SearchResultCard } from '@/components/SearchResultCard';
import { ServerToast } from '@/components/ServerToast';
import { Typography } from '@/components/Typography';
import { MIN_SEARCH_QUERY_LENGTH, SEARCH_QUERY_PARAM } from '@/constants/search';
import { TOAST_ERROR_MESSAGES } from '@/constants/toasts';
import { searchWorksByText } from '@/services/openLibraryApi/search';
import { isQueryLongEnough } from '@/utils/search';

const RESULTS_PER_PAGE = 20;

interface Props {
  searchParams: PageProps<'/search'>['searchParams'];
}

const Component: React.FC<Props> = async ({ searchParams }) => {
  const { page, [SEARCH_QUERY_PARAM]: searchedText } = await searchParams;
  const query = typeof searchedText === 'string' ? searchedText.trim() : '';

  if (!isQueryLongEnough(query)) {
    return (
      <Typography className="text-gray" variant="subtitle">
        Search for a book by its title, author or topic, using at least {MIN_SEARCH_QUERY_LENGTH}{' '}
        characters.
      </Typography>
    );
  }

  const pageNumber = Number(page);
  const isValidPage = typeof page === 'string' && Number.isInteger(pageNumber) && pageNumber >= 1;
  const currentPage = isValidPage ? pageNumber : 1;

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

  return (
    <div className="animate-fade-in">
      <Typography className="mb-[12px] text-gray" variant="subtitle">
        {bookCount.toLocaleString('en-US')} {bookCount === 1 ? 'book' : 'books'} found for “{query}”
      </Typography>
      <ul className="flex flex-col gap-[16px]">
        {books.map((book) => (
          <SearchResultCard book={book} key={book.key} />
        ))}
      </ul>
      {pageCount > 1 && (
        <SearchPages currentPage={currentPage} pageCount={pageCount} query={query} />
      )}
    </div>
  );
};

export const SearchResults = memo(Component);
