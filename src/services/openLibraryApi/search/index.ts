/* eslint-disable id-length -- the Search API names its query parameter `q` */

import { fetchOpenLibraryApi } from '@/services/openLibraryApi';

import type {
  SearchAuthorsResponse,
  SearchAuthorsVariables,
  SearchWorkByIdResponse,
  SearchWorkByIdVariables,
  SearchWorksByAuthorResponse,
  SearchWorksByAuthorVariables,
  SearchWorksBySubjectResponse,
  SearchWorksBySubjectVariables,
  SearchWorksByTextResponse,
  SearchWorksByTextVariables,
  SearchWorksResponse,
  SearchWorksVariables,
} from './types';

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

export const searchWorksBySubject = ({ limit, page, query }: SearchWorksBySubjectVariables) =>
  fetchOpenLibraryApi<SearchWorksBySubjectResponse>('/search.json', {
    fields: 'author_name,cover_i,first_publish_year,key,title',
    limit: String(limit),
    page: String(page),
    q: `${query} language:eng`,
    sort: 'trending',
  });

const SEARCH_SYNTAX_CHARACTERS = /[!"&()*+/:?[\\\]^{|}~-]/gu;

export const searchAuthors = ({ limit, page, query }: SearchAuthorsVariables) => {
  // A query with a stray syntax character fails once it's combined with the filter, so they're escaped.
  const escapedQuery = query.replaceAll(SEARCH_SYNTAX_CHARACTERS, '\\$&');

  return fetchOpenLibraryApi<SearchAuthorsResponse>('/search/authors.json', {
    fields: 'birth_date,death_date,key,name,top_work,work_count',
    limit: String(limit),
    page: String(page),
    q: `(${escapedQuery}) AND work_count:[1 TO *]`,
    sort: 'work_count desc',
  });
};
