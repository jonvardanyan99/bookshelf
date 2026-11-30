import { index, integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

const createdAt = () =>
  integer({ mode: 'timestamp' })
    .notNull()
    .$defaultFn(() => new Date());

const updatedAt = () =>
  integer({ mode: 'timestamp' })
    .notNull()
    .$defaultFn(() => new Date())
    .$onUpdateFn(() => new Date());

export const users = sqliteTable('users', {
  createdAt: createdAt(),
  email: text().notNull().unique(),
  emailVerified: integer({ mode: 'boolean' }).notNull().default(false),
  id: integer().primaryKey({ autoIncrement: true }),
  image: text(),
  screenName: text().notNull(),
  screenNameKey: text().notNull().unique(),
  updatedAt: updatedAt(),
});

export const sessions = sqliteTable(
  'sessions',
  {
    createdAt: createdAt(),
    expiresAt: integer({ mode: 'timestamp' }).notNull(),
    id: integer().primaryKey({ autoIncrement: true }),
    ipAddress: text(),
    token: text().notNull().unique(),
    updatedAt: updatedAt(),
    userAgent: text(),
    userId: integer()
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
  },
  (table) => [index('sessions_user_id_idx').on(table.userId)],
);

export const accounts = sqliteTable(
  'accounts',
  {
    accessToken: text(),
    accessTokenExpiresAt: integer({ mode: 'timestamp' }),
    accountId: text().notNull(),
    createdAt: createdAt(),
    id: integer().primaryKey({ autoIncrement: true }),
    idToken: text(),
    password: text(),
    providerId: text().notNull(),
    refreshToken: text(),
    refreshTokenExpiresAt: integer({ mode: 'timestamp' }),
    scope: text(),
    updatedAt: updatedAt(),
    userId: integer()
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
  },
  (table) => [index('accounts_user_id_idx').on(table.userId)],
);

export const verifications = sqliteTable(
  'verifications',
  {
    createdAt: createdAt(),
    expiresAt: integer({ mode: 'timestamp' }).notNull(),
    id: integer().primaryKey({ autoIncrement: true }),
    identifier: text().notNull(),
    updatedAt: updatedAt(),
    value: text().notNull(),
  },
  (table) => [index('verifications_identifier_idx').on(table.identifier)],
);
