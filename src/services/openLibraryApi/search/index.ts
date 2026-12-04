import { fetchOpenLibraryApi } from '@/services/openLibraryApi';
import type {
  SearchWorkByIdResponse,
  SearchWorkByIdVariables,
  SearchWorksByTextResponse,
  SearchWorksByTextVariables,
  SearchWorksResponse,
  SearchWorksVariables,
} from '@/services/openLibraryApi/search/types';

export const searchWorks = ({ limit = 20, query, sort = 'trending' }: SearchWorksVariables) =>
  fetchOpenLibraryApi<SearchWorksResponse>('/search.json', {
    fields: 'author_name,cover_i,key,title',
    has_fulltext: 'true',
    limit: String(limit),
    // eslint-disable-next-line id-length -- the Search API names its query parameter `q`
    q: `${query} language:eng`,
    sort,
  });

export const searchWorksByText = ({ limit, page, query }: SearchWorksByTextVariables) =>
  fetchOpenLibraryApi<SearchWorksByTextResponse>('/search.json', {
    fields: 'author_name,cover_i,first_publish_year,key,title',
    limit: String(limit),
    page: String(page),
    // eslint-disable-next-line id-length -- the Search API names its query parameter `q`
    q: query,
  });

export const searchWorkById = ({ workId }: SearchWorkByIdVariables) =>
  fetchOpenLibraryApi<SearchWorkByIdResponse>('/search.json', {
    fields: 'cover_i',
    limit: '1',
    // eslint-disable-next-line id-length -- the Search API names its query parameter `q`
    q: `key:/works/${workId}`,
  });
