import Image, { type StaticImageData } from 'next/image';
import { memo } from 'react';

import arrowRightIcon from '@/assets/icons/arrow-right.svg';
import globeIcon from '@/assets/icons/globe.svg';
import landmarkIcon from '@/assets/icons/landmark.svg';
import pencilIcon from '@/assets/icons/pencil.svg';
import { Link } from '@/components/Link';
import { Typography } from '@/components/Typography';
import { OPEN_LIBRARY_LINKS } from '@/constants/links';

interface Fact {
  description: string;
  icon: StaticImageData;
  iconAlt: string;
  title: string;
}

const FACTS: Fact[] = [
  {
    description: 'By anyone, like Wikipedia',
    icon: pencilIcon as StaticImageData,
    iconAlt: 'Pencil',
    title: 'Editable',
  },
  {
    description: 'Every record, free to download',
    icon: globeIcon as StaticImageData,
    iconAlt: 'Globe',
    title: 'Public',
  },
  {
    description: 'Built on the Open Library catalog',
    icon: landmarkIcon as StaticImageData,
    iconAlt: 'Library building',
    title: 'Nonprofit',
  },
];

const TITLE_ID = 'community-title';

const Component: React.FC = () => (
  <section
    aria-labelledby={TITLE_ID}
    className="mb-[32px] flex flex-col gap-[24px] rounded-[8px] border border-gray-light bg-linear-to-br from-white to-beige p-[24px] shadow-raised lg:flex-row"
  >
    <div className="flex-1">
      <Typography className="mb-[12px] max-w-[340px] text-h3!" id={TITLE_ID} variant="h2">
        A library made by the people who use it.
      </Typography>
      <Typography className="mb-[24px] max-w-[565px] text-gray" variant="body">
        A catalog for every book ever published, maintained by readers like you.
      </Typography>
      <Link
        className="h-[32px]! gap-[8px] px-[12px]! text-subtitle!"
        href={OPEN_LIBRARY_LINKS.librarians}
        variant="primary"
      >
        Become a Librarian
        <Image alt="Arrow right" className="size-[16px]" src={arrowRightIcon as StaticImageData} />
      </Link>
    </div>
    <dl className="flex flex-col gap-[12px] lg:mt-[4px]">
      {FACTS.map((fact) => (
        <div key={fact.title}>
          <dt className="mb-[4px] flex items-center gap-[12px]">
            <Image alt={fact.iconAlt} className="size-[24px]" src={fact.icon} />
            <Typography className="font-semibold" variant="subtitle">
              {fact.title}
            </Typography>
          </dt>
          <dd className="pl-[36px]">
            <Typography className="text-gray" variant="subtitle">
              {fact.description}
            </Typography>
          </dd>
        </div>
      ))}
    </dl>
  </section>
);

export const Community = memo(Component);
