import { fetchOpenLibraryApi } from '@/services/openLibraryApi';
import type {
  FetchAuthorResponse,
  FetchAuthorVariables,
} from '@/services/openLibraryApi/authors/types';

export const fetchAuthor = ({ authorId }: FetchAuthorVariables) =>
  fetchOpenLibraryApi<FetchAuthorResponse>(`/authors/${authorId}.json`, {});
