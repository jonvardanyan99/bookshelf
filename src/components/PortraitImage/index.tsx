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
  // A landscape image fills the portrait box by its height, so it renders wider than the box: sized for 3:2.
  sizes: string;
}

const SIZE_STYLES: Record<ComponentSize, SizeStyle> = {
  large: {
    className: 'h-[300px] w-[200px]',
    imageSize: 'L',
    placeholderIconClassName: 'size-[32px]',
    sizes: '450px',
  },
  medium: {
    className: 'h-[180px] w-[120px]',
    imageSize: 'L',
    placeholderIconClassName: 'size-[32px]',
    sizes: '270px',
  },
  small: {
    className: 'h-[66px] w-[44px]',
    imageSize: 'M',
    placeholderIconClassName: 'size-[20px]',
    sizes: '99px',
  },
};

interface Props {
  alt: string;
  className: string;
  getImageUrl: (imageId: number, imageSize: CoverSize) => string;
  imageId?: number | null;
  placeholderCaption?: string;
  size: ComponentSize;
}

const Component: React.FC<Props> = ({
  alt,
  className,
  getImageUrl,
  imageId,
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
      {imageId ? (
        <Image
          alt={alt}
          className="object-cover"
          fill
          sizes={sizeStyle.sizes}
          src={getImageUrl(imageId, sizeStyle.imageSize)}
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
