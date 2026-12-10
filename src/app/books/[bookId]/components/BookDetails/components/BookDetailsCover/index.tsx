import { memo } from 'react';

import { BookCover } from '@/components/BookCover';
import { ServerToast } from '@/components/ServerToast';
import { TOAST_ERROR_MESSAGES } from '@/constants/toasts';
import { searchWorkById } from '@/services/openLibraryApi/search';
import type { SearchWorkByIdVariables } from '@/services/openLibraryApi/search/types';
import type { Work } from '@/services/openLibraryApi/works/types';

interface Props {
  bookId: SearchWorkByIdVariables['workId'];
  covers: Work['covers'];
  title: Work['title'];
}

const Component: React.FC<Props> = async ({ bookId, covers, title }) => {
  const bookCoverId = covers?.find((cover) => cover > 0);

  if (bookCoverId) {
    return <BookCover coverId={bookCoverId} hasPlaceholderCaption size="large" title={title} />;
  }

  const searchResult = await searchWorkById({ workId: bookId });

  if (!searchResult.data) {
    return (
      <>
        <BookCover hasPlaceholderCaption size="large" title={title} />
        <ServerToast message={TOAST_ERROR_MESSAGES.bookDetailsUnavailable} type="error" />
      </>
    );
  }

  const searchedCoverId = searchResult.data.docs[0]?.cover_i;

  return <BookCover coverId={searchedCoverId} hasPlaceholderCaption size="large" title={title} />;
};

export const BookDetailsCover = memo(Component);
