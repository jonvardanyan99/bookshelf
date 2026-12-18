import type { Metadata } from 'next';
import { Suspense } from 'react';

import { Loader } from '@/components/Loader';
import { getGenreOrExit } from '@/lib/genres';

import { GenreDetails } from './components/GenreDetails';

export const generateMetadata = async ({
  params,
}: PageProps<'/genres/[genreSlug]'>): Promise<Metadata> => {
  const { genreSlug } = await params;
  const genre = getGenreOrExit(genreSlug);

  return { title: genre.name };
};

export default function GenrePage({ params, searchParams }: PageProps<'/genres/[genreSlug]'>) {
  return (
    <Suspense fallback={<Loader size="large" />}>
      <GenreDetails params={params} searchParams={searchParams} />
    </Suspense>
  );
}
