// Decks meta populares do Clash Royale (RoyaleAPI - mais usados e com melhor taxa de vitória)
// Baseado em dados reais do site royaleapi.com
export const POPULAR_META_DECKS = [
  {
    name: 'X-Bow HeroKnight 3.0 Cycle',
    cards: ['Archers (Evolução)', 'Electro Spirit', 'Fireball', 'Knight (Hero)', 'Skeletons', 'Tesla (Evolução)', 'The Log', 'X-Bow'],
    tags: ['cycle', 'controle', 'siege']
  },
  {
    name: 'HeroGobs EvoGhost Bait',
    cards: ['Dart Goblin', 'Goblins (Hero)', 'Rascals', 'Rocket', 'Royal Ghost (Evolução)', 'Skeleton Barrel (Evolução)', 'Suspicious Bush', 'The Log'],
    tags: ['bait', 'agressivo', 'ciclo']
  },
  {
    name: 'EvoRHogs GobHut 3.3 Cycle',
    cards: ['Barbarian Barrel', 'Electro Spirit', 'Goblin Hut', 'Lightning', 'Magic Archer (Hero)', 'Royal Ghost (Evolução)', 'Royal Hogs (Evolução)', 'Skeletons'],
    tags: ['ciclo', 'agressivo', 'win-condition']
  },
  {
    name: 'EvoMortar Cart HeroGobs',
    cards: ['Barbarian Barrel', 'Cannon Cart', 'Fireball', 'Goblins (Hero)', 'Minions', 'Mortar (Evolução)', 'Rascals', 'Skeleton Barrel (Evolução)'],
    tags: ['controle', 'defesa', 'bait']
  },
  {
    name: 'Pekka Bandit EWiz Ghost',
    cards: ['Bandit', 'Battle Ram (Evolução)', 'Electro Wizard', 'Fireball', 'Magic Archer (Hero)', 'P.E.K.K.A', 'Royal Ghost (Evolução)', 'Zap'],
    tags: ['beatdown', 'agressivo', 'tanque']
  },
  {
    name: 'Hog HeroIG 2.6 Cycle',
    cards: ['Cannon (Evolução)', 'Fireball', 'Hog Rider', 'Ice Golem (Hero)', 'Ice Spirit', 'Musketeer', 'Skeletons (Evolução)', 'The Log'],
    tags: ['ciclo', 'win-condition', 'rápido']
  },
  {
    name: 'Hog Evo Exec Nado',
    cards: ['Executioner (Evolução)', 'Goblins (Hero)', 'Hog Rider', 'Ice Spirit', 'Rocket', 'The Log', 'Tornado', 'Valkyrie (Evolução)'],
    tags: ['controle', 'agressivo', 'win-condition']
  },
  {
    name: 'HeroIG Musk 2.9 Cycle',
    cards: ['Balloon', 'Barbarian Barrel', 'Bomb Tower', 'Giant Snowball', 'Ice Golem (Hero)', 'Miner', 'Musketeer (Evolução)', 'Skeletons (Evolução)'],
    tags: ['ciclo', 'defesa', 'win-condition']
  },
  {
    name: 'RamRider EvoMK Furnace',
    cards: ['Fireball', 'Furnace', 'Goblins (Hero)', 'Mega Knight (Evolução)', 'Ram Rider', 'Royal Ghost (Evolução)', 'Spirit Empress', 'Zap'],
    tags: ['beatdown', 'tanque', 'agressivo']
  },
  {
    name: 'GS DP HeroWiz MW',
    cards: ['Barbarian Barrel', 'Battle Ram (Evolução)', 'Dark Prince', 'Giant Skeleton', 'Mother Witch', 'Royal Ghost (Evolução)', 'Vines', 'Wizard (Hero)'],
    tags: ['beatdown', 'agressivo', 'mágico']
  },
  {
    name: 'EvoRG FishBoy Hunter',
    cards: ['Barbarian Barrel (Hero)', 'Electro Spirit', 'Fireball', 'Fisherman', 'Hunter', 'Royal Ghost (Evolução)', 'Royal Giant (Evolução)', 'Skeletons'],
    tags: ['ciclo', 'win-condition', 'uso-alto']
  },
  {
    name: 'LH Spirit Empress Valk',
    cards: ['Fireball', 'Lava Hound', 'Mega Minion (Hero)', 'Skeletons', 'Spirit Empress', 'Tombstone', 'Valkyrie (Evolução)', 'Zap (Evolução)'],
    tags: ['beatdown', 'aéreo', 'tanque']
  }
];

export function getMetaDeckInfo(): string {
  const decksJson = JSON.stringify(
    POPULAR_META_DECKS.map(deck => ({
      name: deck.name,
      tags: deck.tags,
      cards: deck.cards,
      description: `${deck.name} - Arquétipo: ${deck.tags.join(', ')}`
    })),
    null,
    2
  );

  return `DECKS META POPULARES (RoyaleAPI - Baseado em dados reais):

${decksJson}

ORIENTAÇÕES:
- Cada deck meta mostra um ARQUÉTIPO específico com cartas especializadas
- Use como REFERÊNCIA para escolher quais 4 meta decks adaptar para o jogador
- Substitua cartas que o jogador NÃO tem por alternativas com nível semelhante
- Priorize SEMPRE as cartas de nível MAIS ALTO do jogador`;
}

