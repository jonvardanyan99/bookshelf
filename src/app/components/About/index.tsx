import { memo } from 'react';

import { Link } from '@/components/Link';
import { Typography } from '@/components/Typography';
import { OPEN_LIBRARY_LINKS } from '@/constants/links';
import { ROUTES } from '@/constants/routes';
import { SEARCH_TYPE_PARAM } from '@/constants/search';
import { AUTHOR_SEARCH_TYPE } from '@/constants/searchTypes';
import { getRouteWithParams } from '@/utils/routes';

const TITLE_ID = 'about-title';

const Component: React.FC = () => {
  const authorSearchHref = getRouteWithParams(ROUTES.search, {
    [SEARCH_TYPE_PARAM]: AUTHOR_SEARCH_TYPE.slug,
  });

  return (
    <section aria-labelledby={TITLE_ID} className="max-w-[565px]">
      <Typography className="mb-[12px] text-h4!" id={TITLE_ID} variant="h2">
        About the Project
      </Typography>
      <Typography className="mb-[12px]" variant="body">
        Bookshelf is an open, editable library catalog, building towards a web page for every book
        ever published. It&apos;s built on{' '}
        <Link href={OPEN_LIBRARY_LINKS.home} variant="inline">
          Open Library
        </Link>
        &apos;s open data.
      </Typography>
      <Typography variant="subtitle">
        Just like Wikipedia, you can contribute new information or corrections to the catalog. You
        can browse by{' '}
        <Typography className="text-subtitle! text-primary" variant="caption">
          genres
        </Typography>{' '}
        or{' '}
        <Link href={authorSearchHref} variant="inline">
          authors
        </Link>
        . If you love books, why not help build a library?
      </Typography>
    </section>
  );
};

export const About = memo(Component);
