import { MIN_SEARCH_QUERY_LENGTH } from '@/constants/search';

// Open Library counts code points, so an emoji is one character, not `length`'s two.
export const isQueryLongEnough = (query: string) =>
  Array.from(query).length >= MIN_SEARCH_QUERY_LENGTH;
