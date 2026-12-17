import type { SearchType } from '@/types/models';

export const BOOK_SEARCH_TYPE: SearchType = {
  hint: 'Search for a book by its title, author or topic',
  name: 'Books',
  placeholder: 'Search by title, author or topic',
  slug: 'books',
};

export const AUTHOR_SEARCH_TYPE: SearchType = {
  hint: 'Search for an author by name',
  name: 'Authors',
  placeholder: 'Search by author name',
  slug: 'authors',
};

export const SEARCH_TYPES: SearchType[] = [BOOK_SEARCH_TYPE, AUTHOR_SEARCH_TYPE];
