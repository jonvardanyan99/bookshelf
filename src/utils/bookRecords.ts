import type { FetchWorkResponse, Work, WorkRedirect } from '@/services/openLibraryApi/works/types';

export const getBookId = (bookKey: string) => bookKey.replace('/works/', '');

export const isBookId = (bookId: string) => /^OL\d+W$/.test(bookId);

export const isBook = (bookRecord: FetchWorkResponse): bookRecord is Work =>
  bookRecord.type.key === '/type/work';

export const isMergedBook = (bookRecord: FetchWorkResponse): bookRecord is WorkRedirect =>
  bookRecord.type.key === '/type/redirect';
