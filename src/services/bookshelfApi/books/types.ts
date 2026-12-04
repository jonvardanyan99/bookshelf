import type { SearchWorksByTextResponse } from '@/services/openLibraryApi/search/types';

export interface SearchBooksVariables {
  query: string;
  signal: AbortSignal;
}

export interface SearchBooksResponse {
  bookCount: SearchWorksByTextResponse['numFound'];
  books: SearchWorksByTextResponse['docs'];
}
