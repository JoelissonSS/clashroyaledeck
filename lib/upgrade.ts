import { DEFAULT_META, META_CARDS } from '@/lib/meta';
import { Card, UpgradeSuggestion } from '@/types/card';
import { Deck } from '@/lib/deck-generator';

const UPGRADE_COSTS_BY_LEVEL: Record<number, number> = {
  1: 50,
  2: 150,
  3: 400,
  4: 1000,
  5: 2000,
  6: 4000,
  7: 8000,
  8: 15000,
  9: 35000,
  10: 75000,
  11: 100000,
  12: 150000,
  13: 200000
};

function upgradeCost(level: number): number {
  return UPGRADE_COSTS_BY_LEVEL[level] ?? 200000;
}

export function suggestUpgrades(cards: Card[], gold: number, decks: Deck[]): UpgradeSuggestion[] {
  const usedCardIds = new Set(decks.flat().map((card) => card.id));

  return cards
    .filter((card) => card.count >= card.requiredForNextLevel && card.level < card.maxLevel)
    .map((card) => {
      const meta = META_CARDS.find((metaCard) => metaCard.name === card.name) ?? DEFAULT_META;
      const cost = upgradeCost(card.level);
      const inDeck = usedCardIds.has(card.id);
      const strongMeta = meta.winRate >= 0.5 && meta.usageRate >= 0.15;
      const affordable = gold >= cost;

      let priority: UpgradeSuggestion['priority'] = 'LOW';
      if (inDeck && strongMeta && affordable) {
        priority = 'HIGH_PRIORITY';
      } else if (strongMeta && affordable) {
        priority = 'MEDIUM';
      }

      return {
        card,
        priority,
        reason: inDeck
          ? 'Used in generated decks and eligible for upgrade.'
          : 'Upgradeable card outside generated decks.',
        upgradeCost: cost
      };
    })
    .sort((a, b) => {
      const ranking = { HIGH_PRIORITY: 3, MEDIUM: 2, LOW: 1 };
      return ranking[b.priority] - ranking[a.priority];
    });
}
