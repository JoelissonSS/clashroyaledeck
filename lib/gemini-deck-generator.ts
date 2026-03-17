import { Card } from '@/types/card';
import { getMetaDeckInfo, POPULAR_META_DECKS } from '@/lib/meta-decks';

export type Deck = Card[];

export type DeckWithStrategy = {
  deck: Deck;
  name: string;
  strategy: string;
};

// Tipo para análise de matchup
interface MetaDeckAnalysis {
  deckName: string;
  matchScore: number; // 0-100
  availableCards: string[];
  missingCards: string[];
  substitutions: { original: string; substitute: string }[];
  topLevelCards: string[];
}

// Normalizar nome da carta para matching (remove acentos, símbolos, etc)
function normalizeCardName(name: string): string {
  return name
    .toLowerCase()
    .replace(/[àáâãäå]/g, 'a')
    .replace(/[èéêë]/g, 'e')
    .replace(/[ìíîï]/g, 'i')
    .replace(/[òóôõö]/g, 'o')
    .replace(/[ùúûü]/g, 'u')
    .replace(/\s*\([^)]*\)/g, '') // Remove parênteses (Evolução), (Hero), etc
    .replace(/[^\w\s]/g, '') // Remove símbolos especiais
    .trim();
}

// Encontrar a carta do player que melhor combina com a carta do meta deck
function findMatchingCard(
  metaCardName: string,
  playerCards: Card[]
): Card | null {
  const normalizedMeta = normalizeCardName(metaCardName);
  
  // Busca exata primeiro
  let match = playerCards.find(
    c => normalizeCardName(c.name) === normalizedMeta
  );
  
  // Se não encontrar, tenta matching parcial (primeiras palavras)
  if (!match) {
    const metaWords = normalizedMeta.split(' ');
    match = playerCards.find(c => {
      const cardWords = normalizeCardName(c.name).split(' ');
      return metaWords.some(word => cardWords.includes(word));
    });
  }
  
  return match || null;
}

// Analisar qual meta deck combina melhor com as cartas do jogador
function analyzeMetaDeckCompatibility(
  playerCards: Card[],
  metaDeckCards: string[]
): MetaDeckAnalysis {
  const available: string[] = [];
  const missing: string[] = [];
  const topLevelCards: string[] = [];
  const availableWithLevels: { name: string; level: number }[] = [];

  // Analisar cada carta do meta deck
  metaDeckCards.forEach(metaCard => {
    const matchedCard = findMatchingCard(metaCard, playerCards);
    
    if (matchedCard) {
      available.push(matchedCard.name);
      availableWithLevels.push({ name: matchedCard.name, level: matchedCard.level });
    } else {
      missing.push(metaCard.replace(/\s*\([^)]*\)/g, '').trim());
    }
  });

  // Calcular score based on availability
  const availabilityScore = (available.length / metaDeckCards.length) * 100;

  // Ordenar cartas disponíveis por nível (maiores primeiro)
  topLevelCards.push(
    ...availableWithLevels
      .sort((a, b) => b.level - a.level)
      .slice(0, 6)
      .map(c => `${c.name} (Lvl ${c.level})`)
  );

  return {
    deckName: '',
    matchScore: Math.round(availabilityScore),
    availableCards: available,
    missingCards: missing,
    substitutions: [],
    topLevelCards
  };
}

// Encontrar os melhores 4 meta decks para este jogador
function selectBestMetaDecks(playerCards: Card[], count = 4): MetaDeckAnalysis[] {
  const analyses = POPULAR_META_DECKS.map(deck => ({
    ...analyzeMetaDeckCompatibility(playerCards, deck.cards),
    deckName: deck.name
  }));

  // Ordenar por score (maior primeiro) e depois por menos missing cards
  return analyses
    .sort((a, b) => {
      if (b.matchScore !== a.matchScore) {
        return b.matchScore - a.matchScore;
      }
      return a.missingCards.length - b.missingCards.length;
    })
    .slice(0, count);
}


// ❌ GEMINI SEMPRE FAZ 404, TÃO SO'ALGORITMO LOCAL MESMO
export async function generateDecksWithGemini(
  playerCards: Card[],
  playerName: string,
  playerTrophies: number,
  options?: { variationSeed?: number }
): Promise<DeckWithStrategy[]> {
  const variationSeed = options?.variationSeed ?? Math.random();

  console.log(`🎯 Gerando decks para ${playerName}...`);

  // 1. Pegar os 4 melhores meta decks
  const bestMetaDecks = selectBestMetaDecks(playerCards, 4);
  
  console.log('✅ Top 4 Meta Decks:');
  bestMetaDecks.forEach((m, i) => {
    console.log(`  ${i+1}. ${m.deckName} (${m.matchScore}% compatível)`);
  });

  // 2. Estratégias de variação
  const strategies = ['Ciclo Rápido', 'Beatdown', 'Controle', 'Bait'];
  const strategyIndex = Math.floor(variationSeed * strategies.length);
  const selectedStrategy = strategies[strategyIndex % strategies.length];

  console.log(`⚡ Estratégia: ${selectedStrategy}`);

  // 3. Gerar 4 decks DIFERENTES baseados nos meta decks
  const usedCardIds = new Set<string>();
  const decks: DeckWithStrategy[] = [];

  for (let i = 0; i < 4; i++) {
    const metaDeck = bestMetaDecks[i];
    const deck: Card[] = [];

    // ✅ Adicionar cartas do meta deck que ele tem
    metaDeck.availableCards.forEach(cardName => {
      const card = playerCards.find(
        c => c.name === cardName && !usedCardIds.has(c.id)
      );
      if (card) {
        deck.push(card);
        usedCardIds.add(card.id);
      }
    });

    // ❌ Se falta, completar com cartas de nível alto que ele não usou
    const sortedByLevel = playerCards
      .filter(c => !usedCardIds.has(c.id))
      .sort((a, b) => b.level - a.level);

    for (const card of sortedByLevel) {
      if (deck.length >= 8) break;
      deck.push(card);
      usedCardIds.add(card.id);
    }

    if (deck.length === 8) {
      decks.push({
        deck,
        name: `${metaDeck.deckName} (${selectedStrategy})`,
        strategy: `${metaDeck.deckName} adaptado com cartas de nível ${
          Math.max(...deck.map(c => c.level))
        }`
      });
    }
  }

  console.log(`✅ ${decks.length} decks gerados com sucesso!`);
  return decks;
}

// Regenerar apenas decks específicos, evitando reutilizar cartas dos outros
export async function regenerateSelectedDecks(
  playerCards: Card[],
  currentDecks: DeckWithStrategy[],
  deckIndices: number[],
  variationSeed: number = Math.random()
): Promise<DeckWithStrategy[]> {
  console.log(`🔄 Regenerando ${deckIndices.length} deck(s)...`);

  // 1. Marcar cartas já usadas nos OUTROS decks (que não serão regenerados)
  const usedCardIds = new Set<string>();
  currentDecks.forEach((deckData, index) => {
    if (!deckIndices.includes(index)) {
      // Este deck NÃO será regenerado, então suas cartas estão em uso
      deckData.deck.forEach(card => usedCardIds.add(card.id));
    }
  });

  console.log(`📌 ${usedCardIds.size} cartas já alocadas em outros decks`);

  // 2. Pegar os melhores meta decks
  const bestMetaDecks = selectBestMetaDecks(playerCards, 4);

  // 3. Estratégias de variação
  const strategies = ['Ciclo Rápido', 'Beatdown', 'Controle', 'Bait'];
  const strategyIndex = Math.floor(variationSeed * strategies.length);
  const selectedStrategy = strategies[strategyIndex % strategies.length];

  console.log(`⚡ Nova estratégia: ${selectedStrategy}`);

  // 4. Regenerar apenas os decks selecionados
  const newDecks = [...currentDecks];

  for (const deckIndex of deckIndices) {
    const metaDeck = bestMetaDecks[deckIndex % bestMetaDecks.length];
    const deck: Card[] = [];

    // ✅ Tentar adicionar cartas do meta deck
    metaDeck.availableCards.forEach(cardName => {
      const card = playerCards.find(
        c => c.name === cardName && !usedCardIds.has(c.id)
      );
      if (card) {
        deck.push(card);
        usedCardIds.add(card.id);
      }
    });

    // ❌ Completar com cartas de nível alto disponíveis
    const sortedByLevel = playerCards
      .filter(c => !usedCardIds.has(c.id))
      .sort((a, b) => b.level - a.level);

    for (const card of sortedByLevel) {
      if (deck.length >= 8) break;
      deck.push(card);
      usedCardIds.add(card.id);
    }

    if (deck.length === 8) {
      newDecks[deckIndex] = {
        deck,
        name: `${metaDeck.deckName} (${selectedStrategy})`,
        strategy: `${metaDeck.deckName} adaptado com cartas de nível ${
          Math.max(...deck.map(c => c.level))
        }`
      };
      console.log(`✅ Deck ${deckIndex + 1} regenerado`);
    } else {
      console.warn(`⚠️ Não foi possível completar deck ${deckIndex + 1} (${deck.length}/8 cartas)`);
    }
  }

  return newDecks;
}
