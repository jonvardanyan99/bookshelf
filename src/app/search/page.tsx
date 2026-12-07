import type { Metadata } from 'next';
import { Suspense } from 'react';

import { SearchResults } from '@/app/search/components/SearchResults';
import { Loader } from '@/components/Loader';
import { Typography } from '@/components/Typography';

const TITLE_ID = 'search-results-title';

export const metadata: Metadata = {
  title: 'Search',
};

export default function SearchPage({ searchParams }: PageProps<'/search'>) {
  return (
    <section aria-labelledby={TITLE_ID}>
      <Typography className="mb-[12px] text-h2!" id={TITLE_ID} variant="h1">
        Search results
      </Typography>
      <Suspense fallback={<Loader className="py-[144px]" size="large" />}>
        <SearchResults searchParams={searchParams} />
      </Suspense>
    </section>
  );
}
