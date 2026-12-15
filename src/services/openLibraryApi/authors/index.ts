import { fetchOpenLibraryApi } from '@/services/openLibraryApi';

import type { FetchAuthorResponse, FetchAuthorVariables } from './types';

export const fetchAuthor = ({ authorId }: FetchAuthorVariables) =>
  fetchOpenLibraryApi<FetchAuthorResponse>(`/authors/${authorId}.json`, {});
