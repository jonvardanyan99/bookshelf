import type { SearchAuthorsResponse as OpenLibrarySearchAuthorsResponse } from '@/services/openLibraryApi/search/types';

export interface SearchAuthorsVariables {
  query: string;
  signal: AbortSignal;
}

export interface SearchAuthorsResponse {
  authorCount: OpenLibrarySearchAuthorsResponse['numFound'];
  authors: OpenLibrarySearchAuthorsResponse['docs'];
}
