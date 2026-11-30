import { memo, Suspense } from 'react';

import { CoverImage } from '@/components/BookCover/components/CoverImage';
import { SearchedBookCover } from '@/components/BookCover/components/SearchedBookCover';
import { Loader } from '@/components/Loader';
import type { BookCoverSize } from '@/types/models';

const LOADER_CLASS_NAMES: Record<BookCoverSize, string> = {
  large: 'p-[142px_92px]',
  medium: 'p-[82px_52px]',
  small: 'p-[25px_14px]',
};

interface Props {
  bookId?: string;
  className?: string;
  coverId?: number | null;
  size: BookCoverSize;
  title: string;
}

const Component: React.FC<Props> = ({ bookId, className, coverId, size, title }) => {
  const isCoverFromSearch = !coverId && bookId !== undefined;

  return isCoverFromSearch ? (
    <Suspense fallback={<Loader className={LOADER_CLASS_NAMES[size]} />}>
      <SearchedBookCover bookId={bookId} className={className} size={size} title={title} />
    </Suspense>
  ) : (
    <CoverImage className={className} coverId={coverId} size={size} title={title} />
  );
};

export const BookCover = memo(Component);
