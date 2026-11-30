import { type NextRequest, NextResponse } from 'next/server';

import { ROUTES } from '@/constants/routes';
import { auth } from '@/lib/auth';

const GUEST_ONLY_ROUTES = [ROUTES.logIn, ROUTES.signUp];

export const proxy = async (request: NextRequest) => {
  const isGuestOnlyPageRequest =
    request.method === 'GET' &&
    GUEST_ONLY_ROUTES.some((route) => route === request.nextUrl.pathname);

  if (!isGuestOnlyPageRequest) {
    return NextResponse.next();
  }

  const sessionResult = await auth.api
    .getSession({ headers: request.headers, returnHeaders: true })
    .catch(() => null);

  if (sessionResult?.response) {
    return NextResponse.redirect(new URL(ROUTES.home, request.nextUrl));
  }

  const response = NextResponse.next();

  // Better Auth expires the cookie of a session that no longer exists
  for (const cookie of sessionResult?.headers.getSetCookie() ?? []) {
    response.headers.append('set-cookie', cookie);
  }

  return response;
};
