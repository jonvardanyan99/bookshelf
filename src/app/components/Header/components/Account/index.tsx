import { memo } from 'react';

import { LogOutButton } from '@/app/components/Header/components/Account/components/LogOutButton';
import { Link } from '@/components/Link';
import { Typography } from '@/components/Typography';
import { ROUTES } from '@/constants/routes';
import { getCurrentUser } from '@/lib/dal';

const Component: React.FC = async () => {
  const user = await getCurrentUser();

  return (
    <div className="flex items-center gap-[12px] max-md:justify-center">
      {user ? (
        <>
          <Typography
            className="text-body! font-semibold wrap-anywhere md:line-clamp-1"
            title={user.screenName}
            variant="caption"
          >
            {user.screenName}
          </Typography>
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
