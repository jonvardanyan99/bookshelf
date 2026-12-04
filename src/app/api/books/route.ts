import type { NextRequest } from 'next/server';

import { SEARCH_QUERY_PARAM } from '@/constants/search';
import type { SearchBooksResponse } from '@/services/bookshelfApi/books/types';
import { searchWorksByText } from '@/services/openLibraryApi/search';
import { isQueryLongEnough } from '@/utils/search';

const BOOKS_PER_SEARCH = 10;

export const GET = async (request: NextRequest) => {
  const query = request.nextUrl.searchParams.get(SEARCH_QUERY_PARAM)?.trim() ?? '';

  if (!isQueryLongEnough(query)) {
    return new Response(null, { status: 400 });
  }

  const searchResult = await searchWorksByText({ limit: BOOKS_PER_SEARCH, page: 1, query });
  const isQueryRejected = searchResult.status === 422;

  if (!searchResult.data && !isQueryRejected) {
    return new Response(null, { status: 502 });
  }

  const searchBooksResponse: SearchBooksResponse = {
    bookCount: searchResult.data?.numFound ?? 0,
    books: searchResult.data?.docs ?? [],
  };

  return Response.json(searchBooksResponse);
};
