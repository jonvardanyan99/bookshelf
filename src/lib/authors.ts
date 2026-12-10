import 'server-only';

import { notFound, redirect } from 'next/navigation';

import { ROUTES } from '@/constants/routes';
import { fetchAuthor } from '@/services/openLibraryApi/authors';
import { getAuthorId, isAuthor, isAuthorId, isMergedAuthor } from '@/utils/authorRecords';

export const getAuthorOrExit = async (authorId: string) => {
  if (!isAuthorId(authorId)) {
    notFound();
  }

  const authorResult = await fetchAuthor({ authorId });

  if (authorResult.status === 404) {
    notFound();
  }

  if (!authorResult.data) {
    return null;
  }

  const author = authorResult.data;

  if (isMergedAuthor(author)) {
    const mergedIntoAuthorId = getAuthorId(author.location);
    const isValidMergeTarget = isAuthorId(mergedIntoAuthorId) && mergedIntoAuthorId !== authorId;

    if (!isValidMergeTarget) {
      notFound();
    }

    redirect(ROUTES.author(mergedIntoAuthorId));
  }

  if (!isAuthor(author)) {
    notFound();
  }

  return author;
};
