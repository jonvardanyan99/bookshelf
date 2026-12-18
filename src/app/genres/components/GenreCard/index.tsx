import { memo } from 'react';

import { Link } from '@/components/Link';
import { Typography } from '@/components/Typography';
import { SUBGENRE_PARAM } from '@/constants/genres';
import { ROUTES } from '@/constants/routes';
import type { Genre } from '@/types/models';
import { getRouteWithParams } from '@/utils/routes';

interface Props {
  genre: Genre;
}

const Component: React.FC<Props> = ({ genre }) => (
  <li className="rounded-[8px] border border-gray-light bg-white p-[16px] shadow-raised">
    <Typography className="mb-[12px] text-h4!" variant="h2">
      <Link href={ROUTES.genre(genre.slug)} variant="text">
        {genre.name}
      </Link>
    </Typography>
    <ul className="flex flex-wrap gap-[12px]">
      {genre.subgenres.map((subgenre) => {
        const subgenreHref = getRouteWithParams(ROUTES.genre(genre.slug), {
          [SUBGENRE_PARAM]: subgenre.slug,
        });

        return (
          <li key={subgenre.slug}>
            <Link href={subgenreHref} variant="inline">
              <Typography className="text-subtitle! font-medium" variant="caption">
                {subgenre.name}
              </Typography>
            </Link>
          </li>
        );
      })}
    </ul>
  </li>
);

export const GenreCard = memo(Component);
