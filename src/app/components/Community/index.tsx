import { clsx } from 'clsx';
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

interface Stat {
  change: string | null;
  label: string;
  value: string;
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

const STATS: Stat[] = [
  { change: '↑ 57%', label: 'New Members', value: '238K' },
  { change: null, label: 'Books Read', value: '277K' },
  { change: '↑ 30%', label: 'Catalog Edits', value: '319K' },
  { change: '↑ 222%', label: 'Reading Goals Set', value: '5.9K' },
];

const CARD_CLASS_NAME =
  'rounded-[8px] border border-gray-light bg-linear-to-br from-white to-beige p-[24px] shadow-raised';

const Component: React.FC = () => (
  <section aria-label="Community" className="mb-[32px] flex flex-col gap-[16px] md:flex-row">
    <div className={clsx(CARD_CLASS_NAME, 'flex flex-col gap-[24px] md:flex-2 lg:flex-row')}>
      <div className="flex-1">
        <Typography className="mb-[12px] max-w-[340px] text-h3!" variant="h2">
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
          <Image
            alt="Arrow right"
            className="size-[16px]"
            src={arrowRightIcon as StaticImageData}
          />
        </Link>
      </div>
      <dl className="mt-[4px] flex flex-col gap-[12px] lg:w-[240px]">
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
    </div>
    <div className={clsx(CARD_CLASS_NAME, 'md:flex-1')}>
      <Typography
        className="mb-[12px] text-caption! font-medium! tracking-[0.24px] text-gray uppercase"
        variant="h2"
      >
        In the last month
      </Typography>
      <dl className="grid grid-cols-2 items-start gap-x-[24px] gap-y-[12px]">
        {STATS.map((stat) => (
          <div className="flex flex-col-reverse gap-[4px]" key={stat.label}>
            <dt>
              <Typography className="text-gray" variant="subtitle">
                {stat.label}
              </Typography>
            </dt>
            <dd className="flex flex-wrap items-baseline gap-[8px]">
              <Typography
                className="text-h4! font-semibold text-primary tabular-nums"
                variant="body"
              >
                {stat.value}
              </Typography>
              {stat.change && (
                <Typography className="text-success tabular-nums" variant="caption">
                  {stat.change}
                </Typography>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export const Community = memo(Component);
