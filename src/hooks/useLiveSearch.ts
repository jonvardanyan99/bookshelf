import { useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';

import { useDebounce } from '@/hooks/useDebounce';
import type { ApiResult, SearchType } from '@/types/models';
import { isQueryLongEnough } from '@/utils/search';

const SEARCH_DELAY_MS = 300;
const SEARCH_STALE_TIME_MS = 5 * 60 * 1000;

interface SearchVariables {
  query: string;
  signal: AbortSignal;
}

interface Options<SearchResponse> {
  query: string;
  search: (variables: SearchVariables) => Promise<ApiResult<SearchResponse>>;
  searchTypeSlug: SearchType['slug'];
  unavailableMessage: string;
}

export const useLiveSearch = <SearchResponse>({
  query,
  search,
  searchTypeSlug,
  unavailableMessage,
}: Options<SearchResponse>) => {
  const debouncedQuery = useDebounce(query, SEARCH_DELAY_MS);
  const isSearchable = isQueryLongEnough(query);
  const isDebouncing = query !== debouncedQuery;
  const searchQuery = useQuery({
    enabled: isSearchable && !isDebouncing,
    queryFn: async ({ signal }) => {
      const searchResult = await search({ query, signal });

      if (!searchResult.data) {
        toast.error(unavailableMessage, { id: unavailableMessage });
      }

      return searchResult;
    },
    queryKey: [searchTypeSlug, query],
    staleTime: (cachedQuery) => (cachedQuery.state.data?.data ? SEARCH_STALE_TIME_MS : 0),
  });

  const hasFreshResults = Boolean(searchQuery.data?.data) && !searchQuery.isStale;
  const isLoadingResults =
    isSearchable && (searchQuery.isFetching || (isDebouncing && !hasFreshResults));
  const searchResponse =
    isSearchable && !isLoadingResults ? (searchQuery.data?.data ?? null) : null;

  return { isLoadingResults, searchResponse };
};
