import { memo } from 'react';

import { ServerToast } from '@/components/ServerToast';
import { Typography } from '@/components/Typography';
import { TOAST_ERROR_MESSAGES } from '@/constants/toasts';
import { searchWorkById } from '@/services/openLibraryApi/search';
import type { SearchWorkByIdVariables } from '@/services/openLibraryApi/search/types';

interface Props {
  bookId: SearchWorkByIdVariables['workId'];
}

const Component: React.FC<Props> = async ({ bookId }) => {
  const searchResult = await searchWorkById({ workId: bookId });

  if (!searchResult.data) {
    return <ServerToast message={TOAST_ERROR_MESSAGES.bookDetailsUnavailable} type="error" />;
  }

  const firstPublishYear = searchResult.data.docs[0]?.first_publish_year;

  if (firstPublishYear === undefined) {
    return null;
  }

  return (
    <Typography className="mt-[4px] text-gray" variant="subtitle">
      First published in {firstPublishYear}
    </Typography>
  );
};

export const FirstPublishYear = memo(Component);
