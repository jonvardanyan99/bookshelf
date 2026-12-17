import { memo } from 'react';

import { AuthorPhoto } from '@/components/AuthorPhoto';
import { Link } from '@/components/Link';
import { Typography } from '@/components/Typography';
import { ROUTES } from '@/constants/routes';
import type { SearchAuthorsResponse } from '@/services/openLibraryApi/search/types';
import { getLifeDates } from '@/utils/authorRecords';

interface Props {
  author: SearchAuthorsResponse['docs'][number];
}

const Component: React.FC<Props> = ({ author }) => {
  const lifeDates = getLifeDates(author.birth_date, author.death_date);
  const bookCount = `${author.work_count.toLocaleString('en-US')} ${author.work_count === 1 ? 'book' : 'books'}`;

  return (
    <li>
      <Link
        className="group flex w-fit gap-[16px]"
        href={ROUTES.author(author.key)}
        variant="plain"
      >
        <AuthorPhoto authorId={author.key} name={author.name} size="small" />
        <div className="wrap-anywhere">
          <Typography
            className="mb-[4px] text-body! font-medium! transition-colors group-hover:text-primary"
            variant="h2"
          >
            {author.name}
          </Typography>
          {lifeDates && (
            <Typography className="mb-[4px] text-gray" variant="subtitle">
              {lifeDates}
            </Typography>
          )}
          <Typography className="text-gray" variant="subtitle">
            {author.top_work ? `${bookCount}, including ${author.top_work}` : bookCount}
          </Typography>
        </div>
      </Link>
    </li>
  );
};

export const AuthorCard = memo(Component);
