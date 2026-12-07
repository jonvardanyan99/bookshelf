'use client';

import { useQuery } from '@tanstack/react-query';
import Form from 'next/form';
import Image, { type StaticImageData } from 'next/image';
import { memo, useCallback, useEffect, useRef } from 'react';
import { toast } from 'sonner';

import { SearchInput } from '@/app/components/Header/components/SearchModal/components/BookSearch/components/SearchInput';
import arrowRightIcon from '@/assets/icons/arrow-right.svg';
import { EmptyData } from '@/components/EmptyData';
import { Link } from '@/components/Link';
import { Loader } from '@/components/Loader';
import { SearchResultCard } from '@/components/SearchResultCard';
import { Typography } from '@/components/Typography';
import { ROUTES } from '@/constants/routes';
import { MIN_SEARCH_QUERY_LENGTH, SEARCH_QUERY_PARAM } from '@/constants/search';
import { TOAST_ERROR_MESSAGES } from '@/constants/toasts';
import { useDebounce } from '@/hooks/useDebounce';
import { searchBooks } from '@/services/bookshelfApi/books';
import { getRouteWithParams } from '@/utils/routes';
import { isQueryLongEnough } from '@/utils/search';

const SEARCH_DELAY_MS = 300;
const SEARCH_STALE_TIME_MS = 5 * 60 * 1000;

interface Props {
  inputValue: string;
  onInputValueChange: (inputValue: string) => void;
  onSubmit: () => void;
}

const Component: React.FC<Props> = ({ inputValue, onInputValueChange, onSubmit }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const query = inputValue.trim();
  const debouncedQuery = useDebounce(query, SEARCH_DELAY_MS);
  const isSearchable = isQueryLongEnough(query);
  const isDebouncing = query !== debouncedQuery;
  const searchBooksQuery = useQuery({
    enabled: isSearchable && !isDebouncing,
    queryFn: async ({ signal }) => {
      const searchResult = await searchBooks({ query, signal });

      if (!searchResult.data) {
        const errorMessage = TOAST_ERROR_MESSAGES.openLibraryUnavailable;
        toast.error(errorMessage, { id: errorMessage });
      }

      return searchResult;
    },
    queryKey: ['books', query],
    staleTime: (cachedQuery) => (cachedQuery.state.data?.data ? SEARCH_STALE_TIME_MS : 0),
  });

  useEffect(() => {
    inputRef.current?.select();
  }, []);

  const handleInputChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      onInputValueChange(event.target.value);
    },
    [onInputValueChange],
  );

  const hasFreshBooks = Boolean(searchBooksQuery.data?.data) && !searchBooksQuery.isStale;
  const isLoadingBooks =
    isSearchable && (searchBooksQuery.isFetching || (isDebouncing && !hasFreshBooks));
  const searchResponse = isSearchable && !isLoadingBooks ? searchBooksQuery.data?.data : null;

  const books = searchResponse?.books ?? [];
  const bookCount = searchResponse?.bookCount ?? 0;
  const statusMessage = searchResponse ? `${bookCount.toLocaleString('en-US')} books found` : '';

  const hasMoreBooks = bookCount > books.length;
  const allBooksHref = getRouteWithParams(ROUTES.search, { [SEARCH_QUERY_PARAM]: query });

  return (
    <search className="flex min-h-0 flex-1 flex-col">
      <Form action={ROUTES.search} className="mb-[12px]" onSubmit={onSubmit}>
        <SearchInput
          aria-label="Search books"
          autoComplete="off"
          // eslint-disable-next-line jsx-a11y/no-autofocus -- the dialog exists only to type a search
          autoFocus
          minLength={MIN_SEARCH_QUERY_LENGTH}
          name={SEARCH_QUERY_PARAM}
          onChange={handleInputChange}
          placeholder="Search by title, author or topic"
          ref={inputRef}
          required
          value={inputValue}
        />
      </Form>
      <Typography className="sr-only" role="status" variant="caption">
        {statusMessage}
      </Typography>
      {isLoadingBooks && <Loader className="py-[24px]" size="medium" />}
      {searchResponse && books.length === 0 && <EmptyData />}
      {books.length > 0 && (
        <>
          <Typography className="mb-[8px] font-semibold text-gray uppercase" variant="caption">
            Books
          </Typography>
          <ul className="flex scrollbar-thin flex-col gap-[12px] overflow-y-auto p-[8px]">
            {books.map((book) => (
              <SearchResultCard book={book} key={book.key} />
            ))}
          </ul>
        </>
      )}
      {hasMoreBooks && (
        <div className="mt-[12px] flex justify-end border-t border-gray-light pt-[12px]">
          <Link className="gap-[8px]" href={allBooksHref} variant="primary">
            See all {bookCount.toLocaleString('en-US')} books
            <Image
              alt="Arrow right"
              className="size-[18px]"
              src={arrowRightIcon as StaticImageData}
            />
          </Link>
        </div>
      )}
    </search>
  );
};

export const BookSearch = memo(Component);
