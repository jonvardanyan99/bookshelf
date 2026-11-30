import 'server-only';

import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { nextCookies } from 'better-auth/next-js';
import { username } from 'better-auth/plugins';

import { db } from '@/db';
import * as schema from '@/db/schema';

export const auth = betterAuth({
  advanced: {
    database: {
      generateId: 'serial',
    },
  },
  // Vercel sets VERCEL_PROJECT_PRODUCTION_URL on every deployment, preview ones included
  baseURL: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000',
  database: drizzleAdapter(db, { provider: 'sqlite', schema, usePlural: true }),
  emailAndPassword: {
    enabled: true,
  },
  plugins: [
    username({
      displayUsername: false,
      schema: {
        user: {
          fields: {
            username: 'screenNameKey',
          },
        },
      },
      // SIGN_UP_SCHEMA already validated the screen name, which may use any letters and spaces
      usernameValidator: () => true,
    }),
    nextCookies(),
  ],
  secret: process.env.SESSION_SECRET,
  user: {
    fields: {
      name: 'screenName',
    },
  },
});
