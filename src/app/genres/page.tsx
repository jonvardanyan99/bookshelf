import type { Metadata } from 'next';

import { Typography } from '@/components/Typography';
import { GENRES } from '@/constants/genres';

import { GenreCard } from './components/GenreCard';

const TITLE_ID = 'genres-title';

export const metadata: Metadata = {
  title: 'Genres',
};

export default function GenresPage() {
  return (
    <section aria-labelledby={TITLE_ID}>
      <Typography className="mb-[12px] text-h2!" id={TITLE_ID} variant="h1">
        Genres
      </Typography>
      <ul className="grid gap-[16px] sm:grid-cols-2 lg:grid-cols-3">
        {GENRES.map((genre) => (
          <GenreCard genre={genre} key={genre.slug} />
        ))}
      </ul>
    </section>
  );
}
