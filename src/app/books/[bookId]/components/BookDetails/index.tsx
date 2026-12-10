import { memo, Suspense } from 'react';

import { AuthorNames } from '@/app/books/[bookId]/components/BookDetails/components/AuthorNames';
import { BookDetailsCover } from '@/app/books/[bookId]/components/BookDetails/components/BookDetailsCover';
import { BookStats } from '@/app/books/[bookId]/components/BookDetails/components/BookStats';
import { FirstPublishYear } from '@/app/books/[bookId]/components/BookDetails/components/FirstPublishYear';
import { EmptyData } from '@/components/EmptyData';
import { ExpandablePreview } from '@/components/ExpandablePreview';
import { Loader } from '@/components/Loader';
import { ReactMarkdown } from '@/components/ReactMarkdown';
import { ServerToast } from '@/components/ServerToast';
import { Typography } from '@/components/Typography';
import { TOAST_ERROR_MESSAGES } from '@/constants/toasts';
import { getBookOrExit } from '@/lib/books';

const TITLE_ID = 'book-title';
const DESCRIPTION_TITLE_ID = 'book-description-title';
const TOPICS_TITLE_ID = 'book-topics-title';

interface Props {
  params: PageProps<'/books/[bookId]'>['params'];
}

const Component: React.FC<Props> = async ({ params }) => {
  const { bookId } = await params;
  const book = await getBookOrExit(bookId);

  if (!book) {
    return <ServerToast message={TOAST_ERROR_MESSAGES.openLibraryUnavailable} type="error" />;
  }

  const description = (
    typeof book.description === 'string' ? book.description : book.description?.value
  )?.trim();
  const authorKeys = book.authors?.map((author) => author.author.key) ?? [];
  const topics = book.subjects?.map((topic) => topic.trim()) ?? [];
  const uniqueTopics = [...new Set(topics)].filter((topic) => topic !== '');

  return (
    <section
      aria-labelledby={TITLE_ID}
      className="flex animate-fade-in flex-col gap-[24px] sm:flex-row"
    >
      <Suspense fallback={<Loader className="p-[142px_92px]" />}>
        <BookDetailsCover bookId={bookId} covers={book.covers} title={book.title} />
      </Suspense>
      <div className="wrap-anywhere">
        <div className="mb-[24px]">
          <Typography className="text-h2!" id={TITLE_ID} variant="h1">
            {book.title}
          </Typography>
          {authorKeys.length > 0 && (
            <Suspense fallback={<Loader className="mt-[4px] py-[4px]" />}>
              <AuthorNames authorKeys={authorKeys} />
            </Suspense>
          )}
          <Suspense fallback={<Loader className="mt-[4px] py-[2px]" />}>
            <FirstPublishYear bookId={bookId} />
          </Suspense>
        </div>
        <Suspense fallback={<Loader className="mb-[24px] py-[31px]" />}>
          <BookStats bookId={bookId} />
        </Suspense>
        <section aria-labelledby={DESCRIPTION_TITLE_ID} className="mb-[24px]">
          <Typography className="mb-[12px] text-h4!" id={DESCRIPTION_TITLE_ID} variant="h2">
            Description
          </Typography>
          {description ? (
            <ExpandablePreview
              collapsedClassName="max-h-[144px]"
              collapseLabel="Read less"
              expandLabel="Read more"
            >
              <ReactMarkdown>{description}</ReactMarkdown>
            </ExpandablePreview>
          ) : (
            <EmptyData />
          )}
        </section>
        <section aria-labelledby={TOPICS_TITLE_ID}>
          <Typography className="mb-[12px] text-h4!" id={TOPICS_TITLE_ID} variant="h2">
            Topics
          </Typography>
          {uniqueTopics.length > 0 ? (
            <ExpandablePreview
              collapsedClassName="max-h-[113px]"
              collapseLabel="Show fewer topics"
              expandLabel={`Show all ${uniqueTopics.length} topics`}
            >
              <ul className="flex flex-wrap gap-[12px]">
                {uniqueTopics.map((topic) => (
                  <li
                    className="rounded-[8px] border border-gray-light bg-beige p-[4px_12px]"
                    key={topic}
                  >
                    <Typography variant="subtitle">{topic}</Typography>
                  </li>
                ))}
              </ul>
            </ExpandablePreview>
          ) : (
            <EmptyData />
          )}
        </section>
      </div>
    </section>
  );
};

export const BookDetails = memo(Component);
