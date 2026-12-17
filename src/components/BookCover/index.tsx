import { clsx } from 'clsx';
import { memo } from 'react';

import { PortraitImage } from '@/components/PortraitImage';
import { getBookCoverUrl } from '@/services/openLibraryApi/covers';
import type { ComponentSize } from '@/types/models';

interface Props {
  className?: string;
  coverId?: number | null;
  hasPlaceholderCaption?: boolean;
  size: ComponentSize;
  title: string;
}

const Component: React.FC<Props> = ({ className, coverId, hasPlaceholderCaption, size, title }) => (
  <PortraitImage
    alt={title}
    className={clsx(
      className,
      'rounded-[4px] shadow-cover after:absolute after:inset-y-0 after:left-0 after:w-[6px] after:bg-linear-to-r after:from-black/20 after:to-transparent',
    )}
    getImageUrl={coverId ? (imageSize) => getBookCoverUrl(coverId, imageSize) : undefined}
    placeholderCaption={hasPlaceholderCaption ? 'No cover' : undefined}
    size={size}
  />
);

export const BookCover = memo(Component);
