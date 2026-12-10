import { memo } from 'react';

import { AuthorPhoto } from '@/components/AuthorPhoto';
import { ServerToast } from '@/components/ServerToast';
import { TOAST_ERROR_MESSAGES } from '@/constants/toasts';
import { fetchAuthor } from '@/services/openLibraryApi/authors';
import type { FetchAuthorVariables } from '@/services/openLibraryApi/authors/types';
import type { SearchAuthorsResponse } from '@/services/openLibraryApi/search/types';
import { isAuthor } from '@/utils/authorRecords';

interface Props {
  authorId: FetchAuthorVariables['authorId'];
  name: SearchAuthorsResponse['docs'][number]['name'];
}

const Component: React.FC<Props> = async ({ authorId, name }) => {
  const authorResult = await fetchAuthor({ authorId });
  const isOutage = !authorResult.data && authorResult.status !== 404;

  if (isOutage) {
    return (
      <>
        <AuthorPhoto name={name} size="small" />
        <ServerToast message={TOAST_ERROR_MESSAGES.authorPhotosUnavailable} type="error" />
      </>
    );
  }

  const photos =
    authorResult.data && isAuthor(authorResult.data) ? authorResult.data.photos : undefined;

  return <AuthorPhoto name={name} photos={photos} size="small" />;
};

export const AuthorCardPhoto = memo(Component);
