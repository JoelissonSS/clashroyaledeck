import { DEFAULT_META, META_CARDS } from '@/lib/meta';
import { Card, ScoredCard } from '@/types/card';

function clamp(value: number, min = 0, max = 1): number {
  return Math.max(min, Math.min(max, value));
}

export function scoreCard(card: Card): ScoredCard {
  const meta = META_CARDS.find((item) => item.name === card.name) ?? DEFAULT_META;

  const levelWeight = card.level / card.maxLevel;
  const metaWeight = clamp((meta.winRate - 0.45) * 2 + meta.usageRate);
  const upgradePotentialWeight = card.count >= card.requiredForNextLevel ? 1 : 0;

  const score = Number((levelWeight * 0.45 + metaWeight * 0.35 + upgradePotentialWeight * 0.2).toFixed(4));

  return {
    ...card,
    score
  };
}

export function scoreCards(cards: Card[]): ScoredCard[] {
  return cards.map(scoreCard).sort((a, b) => b.score - a.score);
}
