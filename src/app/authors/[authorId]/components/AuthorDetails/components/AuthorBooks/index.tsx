import { memo } from 'react';

import { EmptyData } from '@/components/EmptyData';
import { Pagination } from '@/components/Pagination';
import { SearchResultCard } from '@/components/SearchResultCard';
import { ServerToast } from '@/components/ServerToast';
import { Typography } from '@/components/Typography';
import { ROUTES } from '@/constants/routes';
import { TOAST_ERROR_MESSAGES } from '@/constants/toasts';
import { searchWorksByAuthor } from '@/services/openLibraryApi/search';
import type { SearchWorksByAuthorVariables } from '@/services/openLibraryApi/search/types';

const BOOKS_PER_PAGE = 20;

interface Props {
  authorId: SearchWorksByAuthorVariables['authorId'];
  currentPage: SearchWorksByAuthorVariables['page'];
  titleId: string;
}

const Component: React.FC<Props> = async ({ authorId, currentPage, titleId }) => {
  const searchResult = await searchWorksByAuthor({
    authorId,
    limit: BOOKS_PER_PAGE,
    page: currentPage,
  });

  if (!searchResult.data) {
    return <ServerToast message={TOAST_ERROR_MESSAGES.openLibraryUnavailable} type="error" />;
  }

  const books = searchResult.data.docs;

  if (books.length === 0) {
    return <EmptyData />;
  }

  const bookCount = searchResult.data.numFound;
  const pageCount = Math.ceil(bookCount / BOOKS_PER_PAGE);

  return (
    <div className="animate-fade-in">
      <Typography className="mb-[12px] text-gray" variant="subtitle">
        {bookCount.toLocaleString('en-US')} {bookCount === 1 ? 'book' : 'books'}
      </Typography>
      <ul className="grid gap-[16px] md:grid-cols-2">
        {books.map((book) => (
          <SearchResultCard book={book} key={book.key} />
        ))}
      </ul>
      {pageCount > 1 && (
        <Pagination
          aria-label="Book pages"
          currentPage={currentPage}
          pageCount={pageCount}
          route={ROUTES.author(authorId)}
          targetId={titleId}
        />
      )}
    </div>
  );
};

export const AuthorBooks = memo(Component);
