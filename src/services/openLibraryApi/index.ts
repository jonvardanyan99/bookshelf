import { cacheLife } from 'next/cache';

import type { ApiResult } from '@/types/models';

// The `minutes` profile, but the browser keeps reusing a failure for only 30 seconds instead of 5 minutes.
const FAILED_RESULT_CACHE_LIFE = { expire: 3600, revalidate: 60, stale: 30 };

export const fetchOpenLibraryApi = async <OpenLibraryResponse>(
  path: string,
  searchParams: Record<string, string>,
): Promise<ApiResult<OpenLibraryResponse>> => {
  'use cache';

  try {
    const url = new URL(path, process.env.OPEN_LIBRARY_URL);
    url.search = new URLSearchParams(searchParams).toString();

    const response = await fetch(url, {
      headers: { 'User-Agent': 'Bookshelf' },
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      cacheLife(FAILED_RESULT_CACHE_LIFE);

      return { data: null, status: response.status };
    }

    const responseBody = (await response.json()) as OpenLibraryResponse;

    cacheLife('days');

    return { data: responseBody, status: response.status };
  } catch {
    cacheLife(FAILED_RESULT_CACHE_LIFE);

    return { data: null, status: null };
  }
};
