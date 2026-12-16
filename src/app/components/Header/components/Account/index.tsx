import { memo } from 'react';

import { Link } from '@/components/Link';
import { Typography } from '@/components/Typography';
import { ROUTES } from '@/constants/routes';
import { getCurrentUser } from '@/lib/dal';

import { LogOutButton } from './components/LogOutButton';

const Component: React.FC = async () => {
  const user = await getCurrentUser();

  return (
    <div className="flex items-center gap-[12px] max-lg:justify-center">
      {user ? (
        <>
          <Link
            aria-label={`${user.screenName}, account`}
            className="group"
            href={ROUTES.account}
            variant="plain"
          >
            <Typography
              className="text-body! font-semibold wrap-anywhere transition-colors group-hover:text-primary"
              variant="caption"
            >
              {user.screenName}
            </Typography>
          </Link>
          <LogOutButton />
        </>
      ) : (
        <>
          <Link className="px-[12px]!" href={ROUTES.logIn} variant="outlined">
            Log In
          </Link>
          <Link className="px-[12px]!" href={ROUTES.signUp} variant="primary">
            Sign Up
          </Link>
        </>
      )}
    </div>
  );
};

export const Account = memo(Component);
