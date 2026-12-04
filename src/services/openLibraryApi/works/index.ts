import { fetchOpenLibraryApi } from '@/services/openLibraryApi';
import type {
  FetchWorkBookshelvesResponse,
  FetchWorkRatingsResponse,
  FetchWorkResponse,
  FetchWorkVariables,
} from '@/services/openLibraryApi/works/types';

export const fetchWork = ({ workId }: FetchWorkVariables) =>
  fetchOpenLibraryApi<FetchWorkResponse>(`/works/${workId}.json`, {});

export const fetchWorkRatings = ({ workId }: FetchWorkVariables) =>
  fetchOpenLibraryApi<FetchWorkRatingsResponse>(`/works/${workId}/ratings.json`, {});

export const fetchWorkBookshelves = ({ workId }: FetchWorkVariables) =>
  fetchOpenLibraryApi<FetchWorkBookshelvesResponse>(`/works/${workId}/bookshelves.json`, {});
