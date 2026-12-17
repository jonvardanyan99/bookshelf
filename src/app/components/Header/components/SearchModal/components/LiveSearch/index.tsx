'use client';

import Form from 'next/form';
import Image, { type StaticImageData } from 'next/image';
import { memo, useCallback, useEffect, useRef } from 'react';

import arrowRightIcon from '@/assets/icons/arrow-right.svg';
import { AuthorCard } from '@/components/AuthorCard';
import { BookCard } from '@/components/BookCard';
import { Button } from '@/components/Button';
import { EmptyData } from '@/components/EmptyData';
import { Link } from '@/components/Link';
import { Loader } from '@/components/Loader';
import { SearchInput } from '@/components/SearchInput';
import { Typography } from '@/components/Typography';
import { ROUTES } from '@/constants/routes';
import { MIN_SEARCH_QUERY_LENGTH, SEARCH_QUERY_PARAM, SEARCH_TYPE_PARAM } from '@/constants/search';
import { AUTHOR_SEARCH_TYPE, SEARCH_TYPES } from '@/constants/searchTypes';
import { TOAST_ERROR_MESSAGES } from '@/constants/toasts';
import { useLiveSearch } from '@/hooks/useLiveSearch';
import { searchAuthors } from '@/services/bookshelfApi/authors';
import type { SearchAuthorsResponse } from '@/services/bookshelfApi/authors/types';
import { searchBooks } from '@/services/bookshelfApi/books';
import type { SearchBooksResponse } from '@/services/bookshelfApi/books/types';
import type { SearchType } from '@/types/models';
import { getRouteWithParams } from '@/utils/routes';

interface Props {
  activeSearchType: SearchType;
  inputValue: string;
  onInputValueChange: (inputValue: string) => void;
  onSearchTypeChange: (searchType: SearchType) => void;
  onSubmit: () => void;
}

const Component: React.FC<Props> = ({
  activeSearchType,
  inputValue,
  onInputValueChange,
  onSearchTypeChange,
  onSubmit,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const query = inputValue.trim();
  const isAuthorSearch = activeSearchType.slug === AUTHOR_SEARCH_TYPE.slug;
  const { isLoadingResults, searchResponse } = useLiveSearch<
    SearchAuthorsResponse | SearchBooksResponse
  >({
    query,
    search: isAuthorSearch ? searchAuthors : searchBooks,
    searchTypeSlug: activeSearchType.slug,
    unavailableMessage: isAuthorSearch
      ? TOAST_ERROR_MESSAGES.authorsUnavailable
      : TOAST_ERROR_MESSAGES.booksUnavailable,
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

  const searchResults =
    searchResponse &&
    ('authors' in searchResponse
      ? {
          cards: searchResponse.authors.map((author) => (
            <AuthorCard author={author} key={author.key} />
          )),
          count: searchResponse.authorCount,
          name: 'author',
        }
      : {
          cards: searchResponse.books.map((book) => <BookCard book={book} key={book.key} />),
          count: searchResponse.bookCount,
          name: 'book',
        });

  const resultCountLabel = searchResults
    ? `${searchResults.count.toLocaleString('en-US')} ${searchResults.name}${searchResults.count === 1 ? '' : 's'}`
    : '';
  const statusMessage = searchResults ? `${resultCountLabel} found` : '';

  const hasMoreResults = searchResults !== null && searchResults.count > searchResults.cards.length;
  const allResultsHref = getRouteWithParams(ROUTES.search, {
    [SEARCH_QUERY_PARAM]: query,
    [SEARCH_TYPE_PARAM]: activeSearchType.slug,
  });

  return (
    <search className="flex min-h-0 flex-1 flex-col">
      <Form action={ROUTES.search} className="mb-[12px]" onSubmit={onSubmit}>
        <SearchInput
          aria-label={`Search ${activeSearchType.name.toLowerCase()}`}
          autoComplete="off"
          // eslint-disable-next-line jsx-a11y/no-autofocus -- the dialog exists only to type a search
          autoFocus
          minLength={MIN_SEARCH_QUERY_LENGTH}
          name={SEARCH_QUERY_PARAM}
          onChange={handleInputChange}
          placeholder={activeSearchType.placeholder}
          ref={inputRef}
          required
          value={inputValue}
        />
        <input name={SEARCH_TYPE_PARAM} type="hidden" value={activeSearchType.slug} />
      </Form>
      <div aria-label="Search type" className="mb-[12px] flex gap-[12px]" role="group">
        {SEARCH_TYPES.map((searchType) => (
          <Button
            aria-pressed={searchType.slug === activeSearchType.slug}
            key={searchType.slug}
            onClick={() => {
              onSearchTypeChange(searchType);
            }}
            type="button"
            variant="outlined"
          >
            {searchType.name}
          </Button>
        ))}
      </div>
      <Typography className="sr-only" role="status" variant="caption">
        {statusMessage}
      </Typography>
      {isLoadingResults && <Loader className="py-[24px]" size="medium" />}
      {searchResults?.cards.length === 0 && <EmptyData />}
      {searchResults && searchResults.cards.length > 0 && (
        <ul className="flex scrollbar-thin flex-col gap-[16px] overflow-y-auto p-[8px]">
          {searchResults.cards}
        </ul>
      )}
      {hasMoreResults && (
        <div className="mt-[12px] flex justify-end border-t border-gray-light pt-[12px]">
          <Link className="gap-[8px]" href={allResultsHref} variant="primary">
            See all {resultCountLabel}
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

export const LiveSearch = memo(Component);
