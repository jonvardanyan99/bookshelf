import { memo } from 'react';

import { RatingStars } from '@/app/books/[bookId]/components/BookDetails/components/BookStats/components/RatingStars';
import { ServerToast } from '@/components/ServerToast';
import { Typography } from '@/components/Typography';
import { TOAST_ERROR_MESSAGES } from '@/constants/toasts';
import { fetchWorkBookshelves, fetchWorkRatings } from '@/services/openLibraryApi/works';
import type { FetchWorkVariables } from '@/services/openLibraryApi/works/types';

const formatCount = (count: number) => count.toLocaleString('en-US');

interface Props {
  bookId: FetchWorkVariables['workId'];
}

const Component: React.FC<Props> = async ({ bookId }) => {
  const [ratingsResult, readingLogResult] = await Promise.all([
    fetchWorkRatings({ workId: bookId }),
    fetchWorkBookshelves({ workId: bookId }),
  ]);

  if (!ratingsResult.data || !readingLogResult.data) {
    return <ServerToast message={TOAST_ERROR_MESSAGES.bookDetailsUnavailable} type="error" />;
  }

  const { average, count } = ratingsResult.data.summary;
  const shelfCounts = readingLogResult.data.counts;
  const stats = [
    {
      average,
      label: 'Average rating',
      value: average === null ? 'Not rated' : average.toFixed(1),
    },
    { label: 'Ratings', value: formatCount(count) },
    { label: 'Want to read', value: formatCount(shelfCounts.want_to_read) },
    { label: 'Currently reading', value: formatCount(shelfCounts.currently_reading) },
    { label: 'Have read', value: formatCount(shelfCounts.already_read) },
  ];

  return (
    <dl className="mb-[24px] flex flex-wrap gap-[16px]">
      {stats.map((stat) => (
        <div
          className="flex flex-col-reverse gap-[4px] rounded-[8px] border border-gray-light bg-beige p-[12px_16px]"
          key={stat.label}
        >
          <dt>
            <Typography className="text-gray" variant="subtitle">
              {stat.label}
            </Typography>
          </dt>
          <dd className="flex items-center gap-[8px]">
            {typeof stat.average === 'number' && <RatingStars average={stat.average} />}
            <Typography className="text-h4! font-semibold text-primary tabular-nums" variant="body">
              {stat.value}
            </Typography>
          </dd>
        </div>
      ))}
    </dl>
  );
};

export const BookStats = memo(Component);
