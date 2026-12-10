import type { ROUTES } from '@/constants/routes';

type RouteValue = (typeof ROUTES)[keyof typeof ROUTES];

type Route =
  | Exclude<RouteValue, (...args: never[]) => string>
  | ReturnType<Extract<RouteValue, (...args: never[]) => string>>;

export const getRouteWithParams = (route: Route, searchParams: Record<string, string>) =>
  `${route}?${new URLSearchParams(searchParams).toString()}`;

// Open Library's search fails on a page whose offset doesn't fit a 32-bit integer.
const MAX_PAGE_NUMBER = 100_000_000;

export const getPageNumber = (pageParam: string | string[] | undefined) => {
  const pageNumber = Number(pageParam);
  const isValidPage =
    typeof pageParam === 'string' && Number.isInteger(pageNumber) && pageNumber >= 1;

  return isValidPage ? Math.min(pageNumber, MAX_PAGE_NUMBER) : 1;
};
