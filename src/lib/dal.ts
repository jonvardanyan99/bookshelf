import 'server-only';

import { eq } from 'drizzle-orm';
import { io } from 'next/cache';
import { headers } from 'next/headers';
import { cache } from 'react';

import { db } from '@/db';
import { accounts, sessions, users } from '@/db/schema';
import { auth } from '@/lib/auth';

export const getCurrentUser = cache(async () => {
  const requestHeaders = await headers();

  // Better Auth reads the clock to check the session's expiry
  await io();

  const session = await auth.api.getSession({ headers: requestHeaders }).catch(() => null);

  return (
    session && {
      email: session.user.email,
      id: session.user.id,
      screenName: session.user.name,
    }
  );
});

// Better Auth's deleteUser runs separate deletes, so one that fails halfway would leave a user
// without a password. A batch deletes everything or nothing.
export const deleteUser = async (userId: number) => {
  await db.batch([
    db.delete(sessions).where(eq(sessions.userId, userId)),
    db.delete(accounts).where(eq(accounts.userId, userId)),
    db.delete(users).where(eq(users.id, userId)),
  ]);
};
