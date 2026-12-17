'use client';

import { memo, useCallback, useState } from 'react';

import { PortraitImage } from '@/components/PortraitImage';
import type { Author, FetchAuthorVariables } from '@/services/openLibraryApi/authors/types';
import { getAuthorPhotoUrl } from '@/services/openLibraryApi/covers';
import type { ComponentSize } from '@/types/models';

interface Props {
  authorId: FetchAuthorVariables['authorId'];
  hasPlaceholderCaption?: boolean;
  name: Author['name'];
  size: ComponentSize;
}

const Component: React.FC<Props> = ({ authorId, hasPlaceholderCaption, name, size }) => {
  const [hasPhoto, setHasPhoto] = useState(true);

  const handleImageError = useCallback(() => {
    setHasPhoto(false);
  }, []);

  return (
    <PortraitImage
      alt={name}
      className="rounded-[8px]"
      getImageUrl={hasPhoto ? (imageSize) => getAuthorPhotoUrl(authorId, imageSize) : undefined}
      onImageError={handleImageError}
      placeholderCaption={hasPlaceholderCaption ? 'No photo' : undefined}
      size={size}
    />
  );
};

export const AuthorPhoto = memo(Component);
