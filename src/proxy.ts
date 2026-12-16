import { type NextRequest, NextResponse } from 'next/server';

import { ROUTES } from '@/constants/routes';
import { auth } from '@/lib/auth';

const GUEST_ONLY_ROUTES = [ROUTES.logIn, ROUTES.signUp];

export const proxy = async (request: NextRequest) => {
  const { pathname } = request.nextUrl;
  const isGuestOnlyRoute = GUEST_ONLY_ROUTES.some((route) => route === pathname);
  const isUserOnlyRoute = pathname === ROUTES.account;

  if (request.method !== 'GET' || (!isGuestOnlyRoute && !isUserOnlyRoute)) {
    return NextResponse.next();
  }

  const sessionResult = await auth.api
    .getSession({ headers: request.headers, returnHeaders: true })
    .catch(() => null);

  if (!sessionResult) {
    return NextResponse.next();
  }

  const isLoggedIn = sessionResult.response !== null;

  if (isGuestOnlyRoute && isLoggedIn) {
    return NextResponse.redirect(new URL(ROUTES.home, request.nextUrl));
  }

  const response =
    isUserOnlyRoute && !isLoggedIn
      ? NextResponse.redirect(new URL(ROUTES.logIn, request.nextUrl))
      : NextResponse.next();

  // Better Auth expires the cookie of a session that no longer exists
  for (const cookie of sessionResult.headers.getSetCookie()) {
    response.headers.append('set-cookie', cookie);
  }

  return response;
};
