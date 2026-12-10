import type { CoverSize } from '@/types/models';

export const getBookCoverUrl = (coverId: number, size: CoverSize) =>
  `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;

export const getAuthorPhotoUrl = (photoId: number, size: CoverSize) =>
  `https://covers.openlibrary.org/a/id/${photoId}-${size}.jpg`;
