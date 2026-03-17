export type CardRarity = 'common' | 'rare' | 'epic' | 'legendary' | 'champion';

export type Card = {
  id: string;
  name: string;
  level: number;
  maxLevel: number;
  count: number;
  requiredForNextLevel: number;
  rarity: CardRarity;
  elixir: number;
  tags: string[];
};

export type MetaCard = {
  name: string;
  usageRate: number;
  winRate: number;
};

export type PlayerProfile = {
  tag: string;
  name: string;
  trophies: number;
  expLevel: number;
  bestTrophies: number;
  gold: number;
  cards: Card[];
};

export type ScoredCard = Card & {
  score: number;
};

export type UpgradePriority = 'HIGH_PRIORITY' | 'MEDIUM' | 'LOW';

export type UpgradeSuggestion = {
  card: Card;
  priority: UpgradePriority;
  reason: string;
  upgradeCost: number;
};
