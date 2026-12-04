import { ROUTES } from '@/constants/routes';
import { SEARCH_QUERY_PARAM } from '@/constants/search';
import { fetchBookshelfApi } from '@/services/bookshelfApi';
import type {
  SearchBooksResponse,
  SearchBooksVariables,
} from '@/services/bookshelfApi/books/types';

export const searchBooks = ({ query, signal }: SearchBooksVariables) =>
  fetchBookshelfApi<SearchBooksResponse>(ROUTES.booksApi, { [SEARCH_QUERY_PARAM]: query }, signal);
