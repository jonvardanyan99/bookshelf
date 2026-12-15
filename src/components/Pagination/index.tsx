import { clsx } from 'clsx';
import Image, { type StaticImageData } from 'next/image';
import { memo } from 'react';

import chevronLeftIcon from '@/assets/icons/chevron-left.svg';
import chevronRightIcon from '@/assets/icons/chevron-right.svg';
import { Link } from '@/components/Link';
import { Typography } from '@/components/Typography';
import { getRouteWithParams } from '@/utils/routes';

type PageGap = 'end-gap' | 'start-gap';

type PageLink = number | PageGap;

const PAGE_LINK_CLASS_NAME = 'h-[32px]! min-w-[32px] justify-center px-[8px]! text-subtitle!';

const MAX_PAGE_LINKS = 7;

const getPageRange = (firstPage: number, lastPage: number) =>
  Array.from({ length: lastPage - firstPage + 1 }, (_, pageIndex) => firstPage + pageIndex);

const getPageLinks = (currentPage: number, pageCount: number): PageLink[] => {
  if (pageCount <= MAX_PAGE_LINKS) {
    return getPageRange(1, pageCount);
  }

  if (currentPage <= 4) {
    return [...getPageRange(1, 5), 'end-gap', pageCount];
  }

  if (currentPage >= pageCount - 3) {
    return [1, 'start-gap', ...getPageRange(pageCount - 4, pageCount)];
  }

  return [1, 'start-gap', currentPage - 1, currentPage, currentPage + 1, 'end-gap', pageCount];
};

interface Props {
  'aria-label': string;
  className?: string;
  currentPage: number;
  pageCount: number;
  route: Parameters<typeof getRouteWithParams>[0];
  searchParams?: Record<string, string>;
  targetId?: string;
}

const Component: React.FC<Props> = ({
  'aria-label': ariaLabel,
  className,
  currentPage,
  pageCount,
  route,
  searchParams,
  targetId,
}) => {
  const getPageHref = (page: number) => {
    const pageHref = getRouteWithParams(route, { ...searchParams, page: String(page) });

    return targetId ? `${pageHref}#${targetId}` : pageHref;
  };

  const pageLinks = getPageLinks(currentPage, pageCount);
  const previousPageHref = getPageHref(currentPage - 1);
  const nextPageHref = getPageHref(currentPage + 1);

  return (
    <nav aria-label={ariaLabel} className={clsx(className, 'mt-[24px]')}>
      <ul className="flex flex-wrap items-center gap-[4px]">
        {currentPage > 1 && (
          <li>
            <Link
              aria-label="Previous page"
              className={PAGE_LINK_CLASS_NAME}
              href={previousPageHref}
              variant="outlined"
            >
              <Image
                alt="Chevron left"
                className="size-[18px]"
                src={chevronLeftIcon as StaticImageData}
              />
            </Link>
          </li>
        )}
        {pageLinks.map((pageLink) => (
          <li key={pageLink}>
            {typeof pageLink === 'number' ? (
              <Link
                aria-current={pageLink === currentPage}
                aria-label={`Page ${pageLink.toLocaleString('en-US')}`}
                className={PAGE_LINK_CLASS_NAME}
                href={getPageHref(pageLink)}
                variant="outlined"
              >
                {pageLink.toLocaleString('en-US')}
              </Link>
            ) : (
              <Typography aria-hidden className="text-gray" variant="caption">
                …
              </Typography>
            )}
          </li>
        ))}
        {currentPage < pageCount && (
          <li>
            <Link
              aria-label="Next page"
              className={PAGE_LINK_CLASS_NAME}
              href={nextPageHref}
              variant="outlined"
            >
              <Image
                alt="Chevron right"
                className="size-[18px]"
                src={chevronRightIcon as StaticImageData}
              />
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
};

export const Pagination = memo(Component);
