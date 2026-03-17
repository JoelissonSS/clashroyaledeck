import { CardRarity } from '@/types/card';

type CardInfo = {
  id: string;
  elixir: number;
  tags: string[];
  rarity: CardRarity;
};

const BASE: Record<string, CardInfo> = {
  'Hog Rider': { id: 'hog-rider', elixir: 4, tags: ['win-condition', 'ground'], rarity: 'rare' },
  Fireball: { id: 'fireball', elixir: 4, tags: ['spell'], rarity: 'rare' },
  'The Log': { id: 'the-log', elixir: 2, tags: ['spell'], rarity: 'legendary' },
  Musketeer: { id: 'musketeer', elixir: 4, tags: ['air-defense', 'ranged'], rarity: 'rare' },
  'Electro Wizard': { id: 'electro-wizard', elixir: 4, tags: ['air-defense', 'ranged'], rarity: 'legendary' },
  Miner: { id: 'miner', elixir: 3, tags: ['win-condition'], rarity: 'legendary' },
  Knight: { id: 'knight', elixir: 3, tags: ['tank'], rarity: 'common' },
  Poison: { id: 'poison', elixir: 4, tags: ['spell'], rarity: 'epic' },
  Skeletons: { id: 'skeletons', elixir: 1, tags: ['cycle'], rarity: 'common' },
  Tesla: { id: 'tesla', elixir: 4, tags: ['air-defense', 'building'], rarity: 'common' },
  Arrows: { id: 'arrows', elixir: 3, tags: ['spell'], rarity: 'common' },
  Valkyrie: { id: 'valkyrie', elixir: 4, tags: ['splash', 'ground'], rarity: 'rare' },
  'Mega Minion': { id: 'mega-minion', elixir: 3, tags: ['air-defense'], rarity: 'rare' },
  'Royal Giant': { id: 'royal-giant', elixir: 6, tags: ['win-condition'], rarity: 'common' },
  'Ice Spirit': { id: 'ice-spirit', elixir: 1, tags: ['cycle'], rarity: 'common' }
};

const RARITY_MAX_LEVEL: Record<CardRarity, number> = {
  common: 14,
  rare: 12,
  epic: 9,
  legendary: 6,
  champion: 6
};

export function getCardInfo(name: string): CardInfo {
  return (
    BASE[name] ?? {
      id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      elixir: 4,
      tags: [],
      rarity: 'common'
    }
  );
}

export function getMaxLevelByRarity(rarity: CardRarity): number {
  return RARITY_MAX_LEVEL[rarity];
}
