export const ROUTES = {
  account: '/account',
  author: (authorId: string) => `/authors/${authorId}` as const,
  authorsApi: '/api/authors',
  book: (bookId: string) => `/books/${bookId}` as const,
  booksApi: '/api/books',
  home: '/',
  logIn: '/account/login',
  search: '/search',
  signUp: '/account/create',
} as const;
