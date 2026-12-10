import { Fragment, memo } from 'react';

import { Link } from '@/components/Link';
import { ServerToast } from '@/components/ServerToast';
import { Typography } from '@/components/Typography';
import { ROUTES } from '@/constants/routes';
import { TOAST_ERROR_MESSAGES } from '@/constants/toasts';
import { fetchAuthor } from '@/services/openLibraryApi/authors';
import type { Work } from '@/services/openLibraryApi/works/types';
import { getAuthorId, isAuthor } from '@/utils/authorRecords';

interface Props {
  authorKeys: NonNullable<Work['authors']>[number]['author']['key'][];
}

const Component: React.FC<Props> = async ({ authorKeys }) => {
  const authorIds = authorKeys.map((authorKey) => getAuthorId(authorKey));
  const uniqueAuthorIds = [...new Set(authorIds)];
  const authorResults = await Promise.all(
    uniqueAuthorIds.map((authorId) => fetchAuthor({ authorId })),
  );
  const isOpenLibraryUnavailable = authorResults.some(
    (authorResult) => !authorResult.data && authorResult.status !== 404,
  );

  if (isOpenLibraryUnavailable) {
    return <ServerToast message={TOAST_ERROR_MESSAGES.bookDetailsUnavailable} type="error" />;
  }

  const authors = authorResults
    .map((authorResult) => authorResult.data)
    .filter((authorRecord) => authorRecord !== null && isAuthor(authorRecord));

  if (authors.length === 0) {
    return null;
  }

  return (
    <Typography className="mt-[4px]" variant="body">
      by{' '}
      {authors.map((author, authorIndex) => (
        <Fragment key={author.key}>
          {authorIndex > 0 && ', '}
          <Link href={ROUTES.author(getAuthorId(author.key))} variant="inline">
            {author.name}
          </Link>
        </Fragment>
      ))}
    </Typography>
  );
};

export const AuthorNames = memo(Component);
