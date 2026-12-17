import type { NextRequest } from 'next/server';

import { SEARCH_QUERY_PARAM } from '@/constants/search';
import type { SearchAuthorsResponse } from '@/services/bookshelfApi/authors/types';
import { searchAuthors } from '@/services/openLibraryApi/search';
import { isQueryLongEnough } from '@/utils/search';

const AUTHORS_PER_SEARCH = 10;

export const GET = async (request: NextRequest) => {
  const query = request.nextUrl.searchParams.get(SEARCH_QUERY_PARAM)?.trim() ?? '';

  if (!isQueryLongEnough(query)) {
    return new Response(null, { status: 400 });
  }

  const searchResult = await searchAuthors({ limit: AUTHORS_PER_SEARCH, page: 1, query });

  if (!searchResult.data) {
    return new Response(null, { status: 502 });
  }

  const searchAuthorsResponse: SearchAuthorsResponse = {
    authorCount: searchResult.data.numFound,
    authors: searchResult.data.docs,
  };

  return Response.json(searchAuthorsResponse);
};
