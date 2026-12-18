import 'server-only';

import { notFound } from 'next/navigation';

import { GENRES } from '@/constants/genres';

export const getGenreOrExit = (genreSlug: string) => {
  const genre = GENRES.find((genre) => genre.slug === genreSlug);

  if (!genre) {
    notFound();
  }

  return genre;
};
