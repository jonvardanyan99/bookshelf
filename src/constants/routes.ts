export const ROUTES = {
  book: (bookId: string) => `/books/${bookId}`,
  booksApi: '/api/books',
  home: '/',
  logIn: '/account/login',
  search: '/search',
  signUp: '/account/create',
} as const;
