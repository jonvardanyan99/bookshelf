'use server';

import { APIError } from 'better-auth/api';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

import { ROUTES } from '@/constants/routes';
import { TOAST_ERROR_MESSAGES } from '@/constants/toasts';
import { auth } from '@/lib/auth';
import { deleteUser, getCurrentUser } from '@/lib/dal';
import {
  clearLogInAttempts,
  consumeDeleteAccountAttempt,
  consumeLogInAttempt,
  consumeSignUpAttempt,
} from '@/lib/rateLimit';
import { setRedirectToast } from '@/lib/toast';
import type { DeleteAccountFormState, LogInFormState, SignUpFormState } from '@/types/formStates';
import { parseForm } from '@/utils/forms';
import {
  DELETE_ACCOUNT_SCHEMA,
  ERROR_MESSAGES,
  LOG_IN_SCHEMA,
  SIGN_UP_SCHEMA,
} from '@/utils/formSchemas';

export const signUp = async (
  _state: SignUpFormState,
  formData: FormData,
): Promise<SignUpFormState> => {
  const form = parseForm(SIGN_UP_SCHEMA, formData);

  if (!form.data) {
    return { errors: form.errors, values: form.values };
  }

  const { email, password, screenName } = form.data;
  const isSignUpAllowed = await consumeSignUpAttempt();

  if (!isSignUpAllowed) {
    return { message: ERROR_MESSAGES.tooManySignUpAttempts, values: form.values };
  }

  try {
    await auth.api.signUpEmail({
      body: { email, name: screenName, password, username: screenName },
      headers: await headers(),
    });
  } catch (error) {
    const errorCode = error instanceof APIError ? error.body?.code : undefined;

    if (errorCode === 'USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL') {
      return { errors: { email: [ERROR_MESSAGES.emailTaken] }, values: form.values };
    }

    if (errorCode === 'USERNAME_IS_ALREADY_TAKEN') {
      return { errors: { screenName: [ERROR_MESSAGES.screenNameTaken] }, values: form.values };
    }

    return { toastError: TOAST_ERROR_MESSAGES.unexpected, values: form.values };
  }

  await setRedirectToast('signedUp');

  return redirect(ROUTES.home);
};

export const logIn = async (
  _state: LogInFormState,
  formData: FormData,
): Promise<LogInFormState> => {
  const form = parseForm(LOG_IN_SCHEMA, formData);

  if (!form.data) {
    return { errors: form.errors, values: form.values };
  }

  const { email, password } = form.data;
  const isLogInAllowed = await consumeLogInAttempt(email);

  if (!isLogInAllowed) {
    return { message: ERROR_MESSAGES.tooManyLogInAttempts, values: form.values };
  }

  try {
    await auth.api.signInEmail({ body: { email, password }, headers: await headers() });
  } catch (error) {
    const isInvalidCredentials =
      error instanceof APIError && error.body?.code === 'INVALID_EMAIL_OR_PASSWORD';

    return isInvalidCredentials
      ? { message: ERROR_MESSAGES.invalidCredentials, values: form.values }
      : { toastError: TOAST_ERROR_MESSAGES.unexpected, values: form.values };
  }

  clearLogInAttempts(email);
  await setRedirectToast('loggedIn');

  return redirect(ROUTES.home);
};

export const logOut = async () => {
  await auth.api.signOut({ headers: await headers() });
  await setRedirectToast('loggedOut');

  return redirect(ROUTES.home);
};

export const deleteAccount = async (
  _state: DeleteAccountFormState,
  formData: FormData,
): Promise<DeleteAccountFormState> => {
  const form = parseForm(DELETE_ACCOUNT_SCHEMA, formData);

  if (!form.data) {
    return { errors: form.errors };
  }

  const user = await getCurrentUser();

  if (!user) {
    return { message: ERROR_MESSAGES.loggedOut };
  }

  const isDeleteAccountAllowed = consumeDeleteAccountAttempt(user.id);

  if (!isDeleteAccountAllowed) {
    return { message: ERROR_MESSAGES.tooManyDeleteAccountAttempts };
  }

  try {
    const requestHeaders = await headers();

    await auth.api.verifyPassword({
      body: { password: form.data.password },
      headers: requestHeaders,
    });
    await deleteUser(Number(user.id));
    await auth.api.signOut({ headers: requestHeaders });
  } catch (error) {
    const errorCode = error instanceof APIError ? error.body?.code : undefined;

    if (errorCode === 'INVALID_PASSWORD') {
      return { errors: { password: [ERROR_MESSAGES.incorrectPassword] } };
    }

    if (errorCode === 'UNAUTHORIZED') {
      return { message: ERROR_MESSAGES.loggedOut };
    }

    return { toastError: TOAST_ERROR_MESSAGES.unexpected };
  }

  await setRedirectToast('accountDeleted');

  return redirect(ROUTES.home);
};
