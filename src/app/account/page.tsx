import type { Metadata } from 'next';
import { Suspense } from 'react';

import { Loader } from '@/components/Loader';
import { Typography } from '@/components/Typography';

import { AccountDetails } from './components/AccountDetails';

const TITLE_ID = 'account-title';

export const metadata: Metadata = {
  title: 'Account',
};

export default function AccountPage() {
  return (
    <section aria-labelledby={TITLE_ID} className="max-w-standalone-page">
      <Typography className="mb-[12px] text-h2! md:text-h1!" id={TITLE_ID} variant="h1">
        Account
      </Typography>
      <Suspense fallback={<Loader size="large" />}>
        <AccountDetails />
      </Suspense>
    </section>
  );
}
