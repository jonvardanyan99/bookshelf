export const TOAST_SUCCESS_MESSAGES = [
  { message: 'Your account was deleted.', name: 'accountDeleted' },
  { message: 'You are logged in.', name: 'loggedIn' },
  { message: 'You are logged out.', name: 'loggedOut' },
  { message: 'Your account was created.', name: 'signedUp' },
] as const;

export type ToastName = (typeof TOAST_SUCCESS_MESSAGES)[number]['name'];

export const TOAST_ERROR_MESSAGES = {
  authorPhotosUnavailable: "Some author photos couldn't load. Please try again later.",
  bookDetailsUnavailable: "Some details about this book couldn't load. Please try again later.",
  connectionLost: "We couldn't reach the server. Check your connection and try again.",
  openLibraryUnavailable: "Books couldn't load right now. Please try again later.",
  unexpected: 'Something went wrong. Please try again.',
};
