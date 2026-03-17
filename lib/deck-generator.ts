import { ScoredCard } from '@/types/card';

export type Deck = ScoredCard[];

function hasTag(deck: Deck, tag: string): boolean {
  return deck.some((card) => card.tags.includes(tag));
}

function fillDeck(target: Deck, pool: ScoredCard[], seen: Set<string>) {
  for (const card of pool) {
    if (target.length >= 8) {
      break;
    }
    if (seen.has(card.id)) {
      continue;
    }

    target.push(card);
    seen.add(card.id);
  }
}

export function generateWarDecks(scoredCards: ScoredCard[]): Deck[] {
  const decks: Deck[] = [[], [], [], []];
  const seen = new Set<string>();

  const winConditions = scoredCards.filter((card) => card.tags.includes('win-condition'));
  const spells = scoredCards.filter((card) => card.tags.includes('spell'));
  const airDefense = scoredCards.filter((card) => card.tags.includes('air-defense'));

  for (const deck of decks) {
    fillDeck(deck, winConditions, seen);
    fillDeck(deck, spells, seen);
    fillDeck(deck, airDefense, seen);
  }

  for (const deck of decks) {
    fillDeck(deck, scoredCards, seen);
  }

  return decks;
}
