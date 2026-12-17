import type { CoverSize } from '@/types/models';

export const getBookCoverUrl = (coverId: number, size: CoverSize) =>
  `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;

export const getAuthorPhotoUrl = (authorId: string, size: CoverSize) =>
  `https://covers.openlibrary.org/a/olid/${authorId}-${size}.jpg?default=false`;
