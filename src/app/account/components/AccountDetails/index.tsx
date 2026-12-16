import { redirect } from 'next/navigation';
import { memo } from 'react';

import { FormActionBoundary } from '@/components/FormActionBoundary';
import { Typography } from '@/components/Typography';
import { ROUTES } from '@/constants/routes';
import { getCurrentUser } from '@/lib/dal';

import { DeleteAccountForm } from './components/DeleteAccountForm';

const DELETE_ACCOUNT_TITLE_ID = 'delete-account-title';

const Component: React.FC = async () => {
  const user = await getCurrentUser();

  if (!user) {
    redirect(ROUTES.logIn);
  }

  const accountFields = [
    { name: 'Screen Name', value: user.screenName },
    { name: 'Email', value: user.email },
  ];

  return (
    <div className="animate-fade-in">
      <dl className="mb-[32px] flex flex-col gap-[12px] wrap-anywhere">
        {accountFields.map((accountField) => (
          <div key={accountField.name}>
            <dt className="mb-[4px]">
              <Typography className="text-gray" variant="subtitle">
                {accountField.name}
              </Typography>
            </dt>
            <dd>
              <Typography variant="body">{accountField.value}</Typography>
            </dd>
          </div>
        ))}
      </dl>
      <section aria-labelledby={DELETE_ACCOUNT_TITLE_ID}>
        <Typography className="mb-[12px] text-h4!" id={DELETE_ACCOUNT_TITLE_ID} variant="h2">
          Delete Account
        </Typography>
        <Typography className="mb-[12px]" variant="body">
          This permanently deletes your account and logs you out on every device. It can&apos;t be
          undone. Enter your password to confirm.
        </Typography>
        <FormActionBoundary>
          <DeleteAccountForm />
        </FormActionBoundary>
      </section>
    </div>
  );
};

export const AccountDetails = memo(Component);
