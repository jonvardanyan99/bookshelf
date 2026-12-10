import type {
  Author,
  AuthorRedirect,
  FetchAuthorResponse,
} from '@/services/openLibraryApi/authors/types';

export const getAuthorId = (authorKey: string) => authorKey.replace('/authors/', '');

export const isAuthorId = (authorId: string) => /^OL\d+A$/.test(authorId);

export const isAuthor = (authorRecord: FetchAuthorResponse): authorRecord is Author =>
  authorRecord.type.key === '/type/author';

export const isMergedAuthor = (authorRecord: FetchAuthorResponse): authorRecord is AuthorRedirect =>
  authorRecord.type.key === '/type/redirect';

export const getLifeDates = (birthDate?: string, deathDate?: string) => {
  if (birthDate && deathDate) {
    return `${birthDate} – ${deathDate}`;
  }

  if (birthDate) {
    return `Born ${birthDate}`;
  }

  return deathDate ? `Died ${deathDate}` : null;
};
