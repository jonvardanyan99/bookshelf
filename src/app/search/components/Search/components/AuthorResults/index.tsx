import { memo } from 'react';

import { AuthorCard } from '@/app/search/components/Search/components/AuthorResults/components/AuthorCard';
import { EmptyData } from '@/components/EmptyData';
import { Pagination } from '@/components/Pagination';
import { ServerToast } from '@/components/ServerToast';
import { Typography } from '@/components/Typography';
import { ROUTES } from '@/constants/routes';
import { SEARCH_QUERY_PARAM, SEARCH_TYPE_PARAM } from '@/constants/search';
import { AUTHOR_SEARCH_TYPE } from '@/constants/searchTypes';
import { TOAST_ERROR_MESSAGES } from '@/constants/toasts';
import { searchAuthors } from '@/services/openLibraryApi/search';
import type { SearchAuthorsVariables } from '@/services/openLibraryApi/search/types';

const RESULTS_PER_PAGE = 20;

interface Props {
  currentPage: SearchAuthorsVariables['page'];
  query: SearchAuthorsVariables['query'];
}

const Component: React.FC<Props> = async ({ currentPage, query }) => {
  const searchResult = await searchAuthors({ limit: RESULTS_PER_PAGE, page: currentPage, query });

  if (!searchResult.data) {
    return <ServerToast message={TOAST_ERROR_MESSAGES.openLibraryUnavailable} type="error" />;
  }

  const authors = searchResult.data.docs;

  if (authors.length === 0) {
    return <EmptyData />;
  }

  const authorCount = searchResult.data.numFound;
  const pageCount = Math.ceil(authorCount / RESULTS_PER_PAGE);
  const paginationSearchParams = {
    [SEARCH_QUERY_PARAM]: query,
    [SEARCH_TYPE_PARAM]: AUTHOR_SEARCH_TYPE.slug,
  };

  return (
    <div className="animate-fade-in">
      <Typography className="mb-[12px] text-gray" variant="subtitle">
        {authorCount.toLocaleString('en-US')} {authorCount === 1 ? 'author' : 'authors'} found for “
        {query}”
      </Typography>
      <ul className="grid gap-[16px] md:grid-cols-2">
        {authors.map((author) => (
          <AuthorCard author={author} key={author.key} />
        ))}
      </ul>
      {pageCount > 1 && (
        <Pagination
          aria-label="Author result pages"
          currentPage={currentPage}
          pageCount={pageCount}
          route={ROUTES.search}
          searchParams={paginationSearchParams}
        />
      )}
    </div>
  );
};

export const AuthorResults = memo(Component);
