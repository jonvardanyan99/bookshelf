import { fetchOpenLibraryApi } from '@/services/openLibraryApi';
import type {
  FetchAuthorResponse,
  FetchAuthorVariables,
} from '@/services/openLibraryApi/authors/types';

export const fetchAuthor = ({ authorKey }: FetchAuthorVariables) =>
  fetchOpenLibraryApi<FetchAuthorResponse>(`${authorKey}.json`, {});
