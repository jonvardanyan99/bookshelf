import { clsx } from 'clsx';
import Image, { type StaticImageData } from 'next/image';
import { memo } from 'react';

import imageOffIcon from '@/assets/icons/image-off.svg';
import { Typography } from '@/components/Typography';
import type { ComponentSize, CoverSize } from '@/types/models';

interface SizeStyle {
  className: string;
  imageSize: CoverSize;
  placeholderIconClassName: string;
}

const SIZE_STYLES: Record<ComponentSize, SizeStyle> = {
  large: {
    className: 'h-[300px] w-[200px]',
    imageSize: 'L',
    placeholderIconClassName: 'size-[32px]',
  },
  medium: {
    className: 'h-[180px] w-[120px]',
    imageSize: 'L',
    placeholderIconClassName: 'size-[32px]',
  },
  small: {
    className: 'h-[66px] w-[44px]',
    imageSize: 'M',
    placeholderIconClassName: 'size-[20px]',
  },
};

interface Props {
  alt: string;
  className: string;
  getImageUrl?: (imageSize: CoverSize) => string;
  onImageError?: () => void;
  placeholderCaption?: string;
  size: ComponentSize;
}

const Component: React.FC<Props> = ({
  alt,
  className,
  getImageUrl,
  onImageError,
  placeholderCaption,
  size,
}) => {
  const sizeStyle = SIZE_STYLES[size];

  return (
    <div
      className={clsx(
        sizeStyle.className,
        className,
        'relative flex shrink-0 flex-col items-center justify-center gap-[8px] overflow-hidden border border-gray-light bg-beige',
      )}
    >
      {getImageUrl ? (
        <Image
          alt={alt}
          className="object-cover"
          fill
          onError={onImageError}
          src={getImageUrl(sizeStyle.imageSize)}
          unoptimized
        />
      ) : (
        <>
          <Image
            alt="Crossed-out image"
            className={sizeStyle.placeholderIconClassName}
            src={imageOffIcon as StaticImageData}
          />
          {placeholderCaption && (
            <Typography className="text-gray" variant="caption">
              {placeholderCaption}
            </Typography>
          )}
        </>
      )}
    </div>
  );
};

export const PortraitImage = memo(Component);
