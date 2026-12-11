import { memo } from 'react';

import { BookCover } from '@/components/BookCover';
import { Link } from '@/components/Link';
import { Typography } from '@/components/Typography';
import { ROUTES } from '@/constants/routes';
import type { WorkSearchResults } from '@/services/openLibraryApi/search/types';
import { getBookId } from '@/utils/bookRecords';

interface Props {
  book: WorkSearchResults['docs'][number];
}

const Component: React.FC<Props> = ({ book }) => (
  <li>
    <Link
      className="group flex w-fit gap-[16px]"
      href={ROUTES.book(getBookId(book.key))}
      variant="plain"
    >
      <BookCover
        className="transition group-hover:translate-y-[-4px] group-hover:shadow-cover-lifted motion-reduce:transition-none"
        coverId={book.cover_i}
        size="small"
        title={book.title}
      />
      <div className="wrap-anywhere">
        <Typography
          className="text-body! font-medium! transition-colors group-hover:text-primary"
          variant="h2"
        >
          {book.title}
        </Typography>
        {book.author_name && (
          <Typography className="mt-[4px] text-gray" variant="subtitle">
            by {book.author_name.join(', ')}
          </Typography>
        )}
        {book.first_publish_year !== undefined && (
          <Typography className="mt-[4px] text-gray" variant="subtitle">
            First published in {book.first_publish_year}
          </Typography>
        )}
      </div>
    </Link>
  </li>
);

export const SearchResultCard = memo(Component);
