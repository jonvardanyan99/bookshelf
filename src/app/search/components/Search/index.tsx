import Form from 'next/form';
import { memo, Suspense } from 'react';

import { AuthorResults } from '@/app/search/components/Search/components/AuthorResults';
import { BookResults } from '@/app/search/components/Search/components/BookResults';
import { Button } from '@/components/Button';
import { Link } from '@/components/Link';
import { Loader } from '@/components/Loader';
import { SearchInput } from '@/components/SearchInput';
import { Typography } from '@/components/Typography';
import { ROUTES } from '@/constants/routes';
import { MIN_SEARCH_QUERY_LENGTH, SEARCH_QUERY_PARAM, SEARCH_TYPE_PARAM } from '@/constants/search';
import { AUTHOR_SEARCH_TYPE, BOOK_SEARCH_TYPE, SEARCH_TYPES } from '@/constants/searchTypes';
import { getPageNumber, getRouteWithParams } from '@/utils/routes';
import { isQueryLongEnough } from '@/utils/search';

interface Props {
  searchParams: PageProps<'/search'>['searchParams'];
}

const Component: React.FC<Props> = async ({ searchParams }) => {
  const {
    page,
    [SEARCH_QUERY_PARAM]: searchedText,
    [SEARCH_TYPE_PARAM]: searchTypeSlug,
  } = await searchParams;
  const query = typeof searchedText === 'string' ? searchedText.trim() : '';
  const currentPage = getPageNumber(page);

  const activeSearchType =
    SEARCH_TYPES.find((searchType) => searchType.slug === searchTypeSlug) ?? BOOK_SEARCH_TYPE;

  return (
    <div>
      <search className="mb-[12px]">
        <Form action={ROUTES.search} className="flex max-w-[640px] items-center gap-[12px]">
          <SearchInput
            aria-label={`Search ${activeSearchType.name.toLowerCase()}`}
            autoComplete="off"
            className="min-w-0 flex-1"
            defaultValue={query}
            key={query}
            minLength={MIN_SEARCH_QUERY_LENGTH}
            name={SEARCH_QUERY_PARAM}
            placeholder={activeSearchType.placeholder}
            required
          />
          <input name={SEARCH_TYPE_PARAM} type="hidden" value={activeSearchType.slug} />
          <Button type="submit" variant="primary">
            Search
          </Button>
        </Form>
      </search>
      <nav aria-label="Search type" className="mb-[24px]">
        <ul className="flex gap-[12px]">
          {SEARCH_TYPES.map((searchType) => {
            const searchTypeHref = getRouteWithParams(
              ROUTES.search,
              query
                ? { [SEARCH_QUERY_PARAM]: query, [SEARCH_TYPE_PARAM]: searchType.slug }
                : { [SEARCH_TYPE_PARAM]: searchType.slug },
            );

            return (
              <li key={searchType.slug}>
                <Link
                  aria-current={searchType.slug === activeSearchType.slug}
                  href={searchTypeHref}
                  variant="outlined"
                >
                  {searchType.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      {isQueryLongEnough(query) ? (
        <Suspense fallback={<Loader className="py-[144px]" size="large" />}>
          {activeSearchType.slug === AUTHOR_SEARCH_TYPE.slug ? (
            <AuthorResults currentPage={currentPage} query={query} />
          ) : (
            <BookResults currentPage={currentPage} query={query} />
          )}
        </Suspense>
      ) : (
        <Typography className="text-gray" variant="subtitle">
          {activeSearchType.hint}, using at least {MIN_SEARCH_QUERY_LENGTH} characters.
        </Typography>
      )}
    </div>
  );
};

export const Search = memo(Component);
