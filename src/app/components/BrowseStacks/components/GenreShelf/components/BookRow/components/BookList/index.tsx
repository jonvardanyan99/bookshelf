import { memo } from 'react';

import { EmptyData } from '@/components/EmptyData';
import { ServerToast } from '@/components/ServerToast';
import { TOAST_ERROR_MESSAGES } from '@/constants/toasts';
import { searchWorks } from '@/services/openLibraryApi/search';
import type { Subgenre } from '@/types/models';

import { ShelfBookCard } from './components/ShelfBookCard';

interface Props {
  query: Subgenre['query'];
  sort?: Subgenre['sort'];
}

const Component: React.FC<Props> = async ({ query, sort }) => {
  const searchResult = await searchWorks({ query, sort });

  if (!searchResult.data) {
    return <ServerToast message={TOAST_ERROR_MESSAGES.booksUnavailable} type="error" />;
  }

  const books = searchResult.data.docs;

  if (books.length === 0) {
    return <EmptyData />;
  }

  return (
    <ul className="flex animate-fade-in scrollbar-thin gap-[16px] overflow-x-auto p-[4px_4px_12px_4px]">
      {books.map((book) => (
        <ShelfBookCard book={book} key={book.key} />
      ))}
    </ul>
  );
};

export const BookList = memo(Component);
