import { memo } from 'react';

import { Link } from '@/components/Link';
import { Typography } from '@/components/Typography';
import { BOOKSHELF_ISSUES_URL, OPEN_LIBRARY_LINKS } from '@/constants/links';
import { ROUTES } from '@/constants/routes';
import { SEARCH_TYPE_PARAM } from '@/constants/search';
import { AUTHOR_SEARCH_TYPE } from '@/constants/searchTypes';
import { getRouteWithParams } from '@/utils/routes';

interface LinkGroup {
  links: {
    href: string;
    name: string;
  }[];
  title: string;
}

const LINK_GROUPS: LinkGroup[] = [
  {
    links: [
      { href: ROUTES.home, name: 'Home' },
      { href: ROUTES.search, name: 'Books' },
      {
        href: getRouteWithParams(ROUTES.search, {
          [SEARCH_TYPE_PARAM]: AUTHOR_SEARCH_TYPE.slug,
        }),
        name: 'Authors',
      },
      { href: ROUTES.genres, name: 'Genres' },
      { href: '#top', name: 'Return to Top' },
    ],
    title: 'Discover',
  },
  {
    links: [
      { href: OPEN_LIBRARY_LINKS.developers, name: 'Developer Center' },
      { href: OPEN_LIBRARY_LINKS.apiDocs, name: 'API Documentation' },
      { href: OPEN_LIBRARY_LINKS.dataDumps, name: 'Bulk Data Dumps' },
      { href: OPEN_LIBRARY_LINKS.writingBots, name: 'Writing Bots' },
    ],
    title: 'Develop',
  },
  {
    links: [
      { href: BOOKSHELF_ISSUES_URL, name: 'Contact Us' },
      { href: OPEN_LIBRARY_LINKS.suggestingEdits, name: 'Suggesting Edits' },
      { href: OPEN_LIBRARY_LINKS.addBook, name: 'Add a Book' },
    ],
    title: 'Help',
  },
];

const Component: React.FC = () => (
  <footer className="mx-auto grid w-fit grid-cols-2 gap-[24px_48px] p-[40px_20px] sm:grid-cols-3 md:gap-[80px]">
    {LINK_GROUPS.map((linkGroup) => (
      <div key={linkGroup.title}>
        <Typography className="mb-[12px] text-caption!" variant="h2">
          {linkGroup.title}
        </Typography>
        <ul className="flex flex-col gap-[4px]">
          {linkGroup.links.map((link) => (
            <li key={link.name}>
              <Link href={link.href} variant="text">
                <Typography variant="caption">{link.name}</Typography>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </footer>
);

export const Footer = memo(Component);
