import { memo } from 'react';

import { CoverImage } from '@/components/BookCover/components/CoverImage';
import { ServerToast } from '@/components/ServerToast';
import { TOAST_ERROR_MESSAGES } from '@/constants/toasts';
import { searchWorkById } from '@/services/openLibrary/search';
import type { BookCoverSize } from '@/types/models';

interface Props {
  bookId: string;
  className?: string;
  size: BookCoverSize;
  title: string;
}

const Component: React.FC<Props> = async ({ bookId, className, size, title }) => {
  const searchResult = await searchWorkById({ workId: bookId });

  if (!searchResult.data) {
    return (
      <>
        <CoverImage className={className} size={size} title={title} />
        <ServerToast message={TOAST_ERROR_MESSAGES.bookDetailsUnavailable} type="error" />
      </>
    );
  }

  const coverId = searchResult.data.docs[0]?.cover_i;

  return <CoverImage className={className} coverId={coverId} size={size} title={title} />;
};

export const SearchedBookCover = memo(Component);
