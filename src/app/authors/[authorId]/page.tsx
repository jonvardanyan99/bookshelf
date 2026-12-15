import type { Metadata } from 'next';
import { Suspense } from 'react';

import { Loader } from '@/components/Loader';
import { getAuthorOrExit } from '@/lib/authors';

import { AuthorDetails } from './components/AuthorDetails';

export const generateMetadata = async ({
  params,
}: PageProps<'/authors/[authorId]'>): Promise<Metadata> => {
  const { authorId } = await params;
  const author = await getAuthorOrExit(authorId);

  return author ? { title: author.name } : {};
};

export default function AuthorPage({ params, searchParams }: PageProps<'/authors/[authorId]'>) {
  return (
    <Suspense fallback={<Loader className="py-[134px]" size="large" />}>
      <AuthorDetails params={params} searchParams={searchParams} />
    </Suspense>
  );
}
