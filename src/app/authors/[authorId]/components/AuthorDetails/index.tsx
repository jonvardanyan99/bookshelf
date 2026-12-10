import { memo, Suspense } from 'react';

import { AuthorBooks } from '@/app/authors/[authorId]/components/AuthorDetails/components/AuthorBooks';
import { AuthorPhoto } from '@/components/AuthorPhoto';
import { EmptyData } from '@/components/EmptyData';
import { ExpandablePreview } from '@/components/ExpandablePreview';
import { Loader } from '@/components/Loader';
import { ReactMarkdown } from '@/components/ReactMarkdown';
import { ServerToast } from '@/components/ServerToast';
import { Typography } from '@/components/Typography';
import { TOAST_ERROR_MESSAGES } from '@/constants/toasts';
import { getAuthorOrExit } from '@/lib/authors';
import { getLifeDates } from '@/utils/authorRecords';
import { getPageNumber } from '@/utils/routes';

const TITLE_ID = 'author-name';
const BIO_TITLE_ID = 'author-bio-title';
const BOOKS_TITLE_ID = 'author-books-title';

interface Props {
  params: PageProps<'/authors/[authorId]'>['params'];
  searchParams: PageProps<'/authors/[authorId]'>['searchParams'];
}

const Component: React.FC<Props> = async ({ params, searchParams }) => {
  const { authorId } = await params;
  const { page } = await searchParams;
  const currentPage = getPageNumber(page);

  const author = await getAuthorOrExit(authorId);

  if (!author) {
    return <ServerToast message={TOAST_ERROR_MESSAGES.openLibraryUnavailable} type="error" />;
  }

  const bio = (typeof author.bio === 'string' ? author.bio : author.bio?.value)?.trim();
  const lifeDates = getLifeDates(author.birth_date, author.death_date);

  return (
    <section aria-labelledby={TITLE_ID} className="animate-fade-in">
      <div className="mb-[32px] flex flex-col gap-[24px] sm:flex-row">
        <AuthorPhoto hasPlaceholderCaption name={author.name} photos={author.photos} size="large" />
        <div className="wrap-anywhere">
          <div className="mb-[24px]">
            <Typography className="text-h2!" id={TITLE_ID} variant="h1">
              {author.name}
            </Typography>
            {lifeDates && (
              <Typography className="mt-[4px] text-gray" variant="subtitle">
                {lifeDates}
              </Typography>
            )}
          </div>
          <section aria-labelledby={BIO_TITLE_ID}>
            <Typography className="mb-[12px] text-h4!" id={BIO_TITLE_ID} variant="h2">
              Bio
            </Typography>
            {bio ? (
              <ExpandablePreview
                collapsedClassName="max-h-[144px]"
                collapseLabel="Read less"
                expandLabel="Read more"
              >
                <ReactMarkdown>{bio}</ReactMarkdown>
              </ExpandablePreview>
            ) : (
              <EmptyData />
            )}
          </section>
        </div>
      </div>
      <section aria-labelledby={BOOKS_TITLE_ID}>
        <Typography className="mb-[12px] text-h4!" id={BOOKS_TITLE_ID} variant="h2">
          Books
        </Typography>
        <Suspense fallback={<Loader className="py-[144px]" size="large" />}>
          <AuthorBooks authorId={authorId} currentPage={currentPage} />
        </Suspense>
      </section>
    </section>
  );
};

export const AuthorDetails = memo(Component);
