import { memo, Suspense } from 'react';

import { GenreShelf } from '@/app/components/BrowseStacks/components/GenreShelf';
import { GenreTiles } from '@/app/components/BrowseStacks/components/GenreTiles';
import { Loader } from '@/components/Loader';
import { FEATURED_GENRE, STACK_GENRES } from '@/constants/genres';

interface Props {
  searchParams: PageProps<'/'>['searchParams'];
}

const Component: React.FC<Props> = async ({ searchParams }) => {
  const { stack } = await searchParams;
  const activeGenre = STACK_GENRES.find((genre) => genre.slug === stack) ?? FEATURED_GENRE;

  return (
    <>
      <GenreTiles activeSlug={activeGenre.slug} genres={STACK_GENRES} />
      <Suspense fallback={<Loader size="large" />}>
        <GenreShelf genre={activeGenre} />
      </Suspense>
    </>
  );
};

export const GenreBrowser = memo(Component);
