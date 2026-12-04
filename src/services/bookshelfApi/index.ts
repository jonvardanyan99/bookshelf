import type { ApiResult } from '@/types/models';

export const fetchBookshelfApi = async <BookshelfApiResponse>(
  path: string,
  searchParams: Record<string, string>,
  signal: AbortSignal,
): Promise<ApiResult<BookshelfApiResponse>> => {
  try {
    const url = new URL(path, window.location.origin);
    url.search = new URLSearchParams(searchParams).toString();

    const response = await fetch(url, {
      signal: AbortSignal.any([signal, AbortSignal.timeout(10_000)]),
    });

    if (!response.ok) {
      return { data: null, status: response.status };
    }

    const responseBody = (await response.json()) as BookshelfApiResponse;

    return { data: responseBody, status: response.status };
  } catch (error) {
    if (signal.aborted) {
      throw error;
    }

    return { data: null, status: null };
  }
};
