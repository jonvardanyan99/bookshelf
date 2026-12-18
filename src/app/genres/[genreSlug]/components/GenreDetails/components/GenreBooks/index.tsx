import { memo } from 'react';

import { BookCard } from '@/components/BookCard';
import { EmptyData } from '@/components/EmptyData';
import { Pagination } from '@/components/Pagination';
import { ServerToast } from '@/components/ServerToast';
import { Typography } from '@/components/Typography';
import { SUBGENRE_PARAM } from '@/constants/genres';
import { ROUTES } from '@/constants/routes';
import { TOAST_ERROR_MESSAGES } from '@/constants/toasts';
import { searchWorksBySubject } from '@/services/openLibraryApi/search';
import type { SearchWorksBySubjectVariables } from '@/services/openLibraryApi/search/types';
import type { Genre, Subgenre } from '@/types/models';

const BOOKS_PER_PAGE = 20;

interface Props {
  currentPage: SearchWorksBySubjectVariables['page'];
  genreSlug: Genre['slug'];
  query: Subgenre['query'];
  subgenreSlug?: Subgenre['slug'];
}

const Component: React.FC<Props> = async ({ currentPage, genreSlug, query, subgenreSlug }) => {
  const searchResult = await searchWorksBySubject({
    limit: BOOKS_PER_PAGE,
    page: currentPage,
    query,
  });

  if (!searchResult.data) {
    return <ServerToast message={TOAST_ERROR_MESSAGES.booksUnavailable} type="error" />;
  }

  const books = searchResult.data.docs;

  if (books.length === 0) {
    return <EmptyData />;
  }

  const bookCount = searchResult.data.numFound;
  const pageCount = Math.ceil(bookCount / BOOKS_PER_PAGE);
  const paginationSearchParams = subgenreSlug ? { [SUBGENRE_PARAM]: subgenreSlug } : undefined;

  return (
    <div className="animate-fade-in">
      <Typography className="mb-[12px] text-gray" variant="subtitle">
        {bookCount.toLocaleString('en-US')} {bookCount === 1 ? 'book' : 'books'}
      </Typography>
      <ul className="grid gap-[16px] md:grid-cols-2">
        {books.map((book) => (
          <BookCard book={book} key={book.key} />
        ))}
      </ul>
      {pageCount > 1 && (
        <Pagination
          aria-label="Book pages"
          currentPage={currentPage}
          pageCount={pageCount}
          route={ROUTES.genre(genreSlug)}
          searchParams={paginationSearchParams}
        />
      )}
    </div>
  );
};

export const GenreBooks = memo(Component);
