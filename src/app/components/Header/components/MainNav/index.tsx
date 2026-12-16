import { clsx } from 'clsx';
import Image, { type StaticImageData } from 'next/image';
import { memo } from 'react';

import { NavLinkButton } from '@/app/components/Header/components/NavLinkButton';
import bookMarkedIcon from '@/assets/icons/book-marked.svg';
import compassIcon from '@/assets/icons/compass.svg';

interface NavLink {
  icon: StaticImageData;
  iconAlt: string;
  name: string;
}

const NAV_LINKS: NavLink[] = [
  {
    icon: bookMarkedIcon as StaticImageData,
    iconAlt: 'Marked book',
    name: 'My Books',
  },
  {
    icon: compassIcon as StaticImageData,
    iconAlt: 'Compass',
    name: 'Browse',
  },
];

type NavOrientation = 'horizontal' | 'vertical';

const CLASS_NAMES: Record<NavOrientation, string> = {
  horizontal: 'flex-row',
  vertical: 'flex-col',
};

interface Props {
  className?: string;
  orientation: NavOrientation;
}

const Component: React.FC<Props> = ({ className, orientation }) => (
  <nav aria-label="Main" className={className}>
    <ul className={clsx(CLASS_NAMES[orientation], 'flex')}>
      {NAV_LINKS.map((navLink) => (
        <li key={navLink.name}>
          <NavLinkButton>
            <Image alt={navLink.iconAlt} className="size-[18px] max-w-none" src={navLink.icon} />
            {navLink.name}
          </NavLinkButton>
        </li>
      ))}
    </ul>
  </nav>
);

export const MainNav = memo(Component);
