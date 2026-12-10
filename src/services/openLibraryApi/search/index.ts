/* eslint-disable id-length -- the Search API names its query parameter `q` */

import { fetchOpenLibraryApi } from '@/services/openLibraryApi';
import type {
  SearchAuthorsResponse,
  SearchAuthorsVariables,
  SearchWorkByIdResponse,
  SearchWorkByIdVariables,
  SearchWorksByAuthorResponse,
  SearchWorksByAuthorVariables,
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
    q: `${query} language:eng`,
    sort,
  });

export const searchWorksByText = ({ limit, page, query }: SearchWorksByTextVariables) =>
  fetchOpenLibraryApi<SearchWorksByTextResponse>('/search.json', {
    fields: 'author_name,cover_i,first_publish_year,key,title',
    limit: String(limit),
    page: String(page),
    q: query,
  });

export const searchWorkById = ({ workId }: SearchWorkByIdVariables) =>
  fetchOpenLibraryApi<SearchWorkByIdResponse>('/search.json', {
    fields: 'cover_i,first_publish_year',
    limit: '1',
    q: `key:/works/${workId}`,
  });

export const searchWorksByAuthor = ({ authorId, limit, page }: SearchWorksByAuthorVariables) =>
  fetchOpenLibraryApi<SearchWorksByAuthorResponse>('/search.json', {
    fields: 'author_name,cover_i,first_publish_year,key,title',
    limit: String(limit),
    page: String(page),
    q: `author_key:${authorId}`,
  });

export const searchAuthors = ({ limit, page, query }: SearchAuthorsVariables) =>
  fetchOpenLibraryApi<SearchAuthorsResponse>('/search/authors.json', {
    fields: 'birth_date,death_date,key,name,top_work,work_count',
    limit: String(limit),
    page: String(page),
    q: query,
    sort: 'work_count desc',
  });
