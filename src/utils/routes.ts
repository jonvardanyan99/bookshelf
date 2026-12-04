import type { ROUTES } from '@/constants/routes';

type StaticRoute = Extract<(typeof ROUTES)[keyof typeof ROUTES], string>;

export const getRouteWithParams = (route: StaticRoute, searchParams: Record<string, string>) =>
  `${route}?${new URLSearchParams(searchParams).toString()}`;
