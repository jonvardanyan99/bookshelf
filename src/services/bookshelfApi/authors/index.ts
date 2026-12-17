import { ROUTES } from '@/constants/routes';
import { SEARCH_QUERY_PARAM } from '@/constants/search';
import { fetchBookshelfApi } from '@/services/bookshelfApi';

import type { SearchAuthorsResponse, SearchAuthorsVariables } from './types';

export const searchAuthors = ({ query, signal }: SearchAuthorsVariables) =>
  fetchBookshelfApi<SearchAuthorsResponse>(
    ROUTES.authorsApi,
    { [SEARCH_QUERY_PARAM]: query },
    signal,
  );
