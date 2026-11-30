import 'server-only';

import { io } from 'next/cache';
import { headers } from 'next/headers';
import { cache } from 'react';

import { auth } from '@/lib/auth';

export const getCurrentUser = cache(async () => {
  const requestHeaders = await headers();

  // Better Auth reads the clock to check the session's expiry
  await io();

  const session = await auth.api.getSession({ headers: requestHeaders }).catch(() => null);

  return session && { id: session.user.id, screenName: session.user.name };
});
