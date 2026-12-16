import type * as zod from 'zod';

import type { DELETE_ACCOUNT_SCHEMA, LOG_IN_SCHEMA, SIGN_UP_SCHEMA } from '@/utils/formSchemas';

export interface FormState<Fields extends string> {
  errors?: Partial<Record<Fields, string[]>>;
  message?: string;
  toastError?: string;
  values?: Partial<Record<Fields, string>>;
}

export type DeleteAccountFormState = FormState<keyof zod.infer<typeof DELETE_ACCOUNT_SCHEMA>>;

export type LogInFormState = FormState<keyof zod.infer<typeof LOG_IN_SCHEMA>>;

export type SignUpFormState = FormState<keyof zod.infer<typeof SIGN_UP_SCHEMA>>;
