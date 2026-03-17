import { MetaCard } from '@/types/card';

export const META_CARDS: MetaCard[] = [
  { name: 'Hog Rider', usageRate: 0.22, winRate: 0.51 },
  { name: 'Fireball', usageRate: 0.28, winRate: 0.5 },
  { name: 'The Log', usageRate: 0.31, winRate: 0.52 },
  { name: 'Musketeer', usageRate: 0.17, winRate: 0.49 },
  { name: 'Electro Wizard', usageRate: 0.13, winRate: 0.53 },
  { name: 'Miner', usageRate: 0.16, winRate: 0.52 },
  { name: 'Knight', usageRate: 0.25, winRate: 0.5 },
  { name: 'Poison', usageRate: 0.18, winRate: 0.51 },
  { name: 'Skeletons', usageRate: 0.24, winRate: 0.5 },
  { name: 'Tesla', usageRate: 0.14, winRate: 0.51 },
  { name: 'Arrows', usageRate: 0.2, winRate: 0.49 },
  { name: 'Valkyrie', usageRate: 0.19, winRate: 0.5 }
];

export const DEFAULT_META: MetaCard = {
  name: 'Unknown',
  usageRate: 0.1,
  winRate: 0.48
};
