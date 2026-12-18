import { memo, Suspense } from 'react';

import { Link } from '@/components/Link';
import { Loader } from '@/components/Loader';
import { Typography } from '@/components/Typography';
import { SUBGENRE_PARAM } from '@/constants/genres';
import { ROUTES } from '@/constants/routes';
import { getGenreOrExit } from '@/lib/genres';
import type { Subgenre } from '@/types/models';
import { getPageNumber, getRouteWithParams } from '@/utils/routes';

import { GenreBooks } from './components/GenreBooks';

const TITLE_ID = 'genre-name';

interface Props {
  params: PageProps<'/genres/[genreSlug]'>['params'];
  searchParams: PageProps<'/genres/[genreSlug]'>['searchParams'];
}

const Component: React.FC<Props> = async ({ params, searchParams }) => {
  const { genreSlug } = await params;
  const { page, [SUBGENRE_PARAM]: subgenreSlug } = await searchParams;
  const currentPage = getPageNumber(page);

  const genre = getGenreOrExit(genreSlug);

  const wholeGenre: Subgenre = { name: 'All', query: genre.query, slug: 'all' };
  const subgenres = [wholeGenre, ...genre.subgenres];
  const activeSubgenre = subgenres.find((subgenre) => subgenre.slug === subgenreSlug) ?? wholeGenre;
  const isWholeGenre = activeSubgenre === wholeGenre;

  return (
    <section aria-labelledby={TITLE_ID} className="animate-fade-in">
      <div className="mb-[12px] flex flex-wrap items-baseline gap-[12px]">
        <Typography className="text-h2!" id={TITLE_ID} variant="h1">
          {genre.name}
        </Typography>
        <Link href={ROUTES.genres} variant="inline">
          <Typography className="text-subtitle! font-medium" variant="caption">
            All genres
          </Typography>
        </Link>
      </div>
      <nav aria-label={`${genre.name} subgenres`} className="mb-[24px]">
        <ul className="flex flex-wrap gap-[12px]">
          {subgenres.map((subgenre) => {
            const subgenreHref =
              subgenre === wholeGenre
                ? ROUTES.genre(genre.slug)
                : getRouteWithParams(ROUTES.genre(genre.slug), {
                    [SUBGENRE_PARAM]: subgenre.slug,
                  });

            return (
              <li key={subgenre.slug}>
                <Link
                  aria-current={subgenre.slug === activeSubgenre.slug}
                  href={subgenreHref}
                  variant="outlined"
                >
                  {subgenre.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <Suspense fallback={<Loader size="large" />}>
        <GenreBooks
          currentPage={currentPage}
          genreSlug={genre.slug}
          query={activeSubgenre.query}
          subgenreSlug={isWholeGenre ? undefined : activeSubgenre.slug}
        />
      </Suspense>
    </section>
  );
};

export const GenreDetails = memo(Component);
