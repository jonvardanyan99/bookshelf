'use client';

import { memo } from 'react';

import { deleteAccount } from '@/actions/auth';
import { Button } from '@/components/Button';
import { TextField } from '@/components/TextField';
import { Typography } from '@/components/Typography';
import { PASSWORD_FIELD } from '@/constants/formFields';
import { useFormAction } from '@/hooks/useFormAction';

const Component: React.FC = () => {
  const [state, action] = useFormAction(deleteAccount, {});

  return (
    <form action={action}>
      <div className="mb-[24px] flex flex-col gap-[12px]">
        <TextField
          autoComplete="current-password"
          errors={state.errors?.[PASSWORD_FIELD]}
          label="Password"
          name={PASSWORD_FIELD}
          type="password"
        />
        {state.message && (
          <Typography className="text-error" role="alert" variant="subtitle">
            {state.message}
          </Typography>
        )}
      </div>
      <Button type="submit" variant="primary">
        Delete Account
      </Button>
    </form>
  );
};

export const DeleteAccountForm = memo(Component);
