import { memo } from 'react';

import { PortraitImage } from '@/components/PortraitImage';
import type { Author } from '@/services/openLibraryApi/authors/types';
import { getAuthorPhotoUrl } from '@/services/openLibraryApi/covers';
import type { ComponentSize } from '@/types/models';

interface Props {
  hasPlaceholderCaption?: boolean;
  name: Author['name'];
  photos?: Author['photos'];
  size: ComponentSize;
}

const Component: React.FC<Props> = ({ hasPlaceholderCaption, name, photos, size }) => {
  const photoId = photos?.find((photo) => photo > 0);

  return (
    <PortraitImage
      alt={name}
      className="rounded-[8px]"
      getImageUrl={getAuthorPhotoUrl}
      imageId={photoId}
      placeholderCaption={hasPlaceholderCaption ? 'No photo' : undefined}
      size={size}
    />
  );
};

export const AuthorPhoto = memo(Component);
