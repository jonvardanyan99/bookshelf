import { clsx } from 'clsx';
import { memo } from 'react';

import { NavLinkButton } from '@/app/components/Header/components/NavLinkButton';

const NAV_LINKS = ['My Books', 'Browse'];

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
        <li key={navLink}>
          <NavLinkButton>{navLink}</NavLinkButton>
        </li>
      ))}
    </ul>
  </nav>
);

export const MainNav = memo(Component);
