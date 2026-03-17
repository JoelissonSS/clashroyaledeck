// Mapeamento de nomes de cartas em inglês para português
const CARD_TRANSLATIONS: Record<string, string> = {
  // Cartas comuns
  Archers: 'Arqueiros',
  'Electro Spirit': 'Espírito Elétrico',
  Fireball: 'Bola de Fogo',
  Knight: 'Cavaleiro',
  Skeletons: 'Esqueletos',
  Tesla: 'Tesla',
  'The Log': 'O Tronco',
  'X-Bow': 'Arco-X',
  'Dart Goblin': 'Goblin de Dardo',
  Goblins: 'Goblins',
  Rascals: 'Patifes',
  Rocket: 'Foguete',
  'Royal Ghost': 'Fantasma Real',
  'Skeleton Barrel': 'Barril de Esqueletos',
  'Suspicious Bush': 'Arbusto Suspeito',
  'Barbarian Barrel': 'Barril de Bárbaro',
  'Goblin Hut': 'Cabana de Goblins',
  Lightning: 'Relâmpago',
  'Magic Archer': 'Arqueiro Mágico',
  'Royal Hogs': 'Porcos Reais',
  'Cannon Cart': 'Carrinho de Canhão',
  Minions: 'Minotauros',
  Mortar: 'Morteiro',
  Bandit: 'Bandida',
  'Battle Ram': 'Carneiro de Batalha',
  'Electro Wizard': 'Mago Elétrico',
  'P.E.K.K.A': 'P.E.K.K.A',
  Zap: 'Zap',
  'Hog Rider': 'Cavaleiro do Porco',
  'Ice Golem': 'Golem de Gelo',
  'Ice Spirit': 'Espírito de Gelo',
  Musketeer: 'Mosqueteira',
  Executioner: 'Executor',
  Tornado: 'Tornado',
  Valkyrie: 'Valquíria',
  Balloon: 'Balão',
  'Giant Snowball': 'Bola de Neve Gigante',
  Miner: 'Mineiro',
  'Bomb Tower': 'Torre de Bombas',
  'Ram Rider': 'Cavaleiro do Carneiro',
  Furnace: 'Fornalha',
  'Spirit Empress': 'Imperatriz dos Espíritos',
  'Mega Knight': 'Mega Cavaleiro',
  'Dark Prince': 'Príncipe Sombrio',
  'Giant Skeleton': 'Esqueleto Gigante',
  'Mother Witch': 'Bruxa-Mãe',
  'Royal Ghost': 'Fantasma Real',
  Vines: 'Vinhas',
  Wizard: 'Mago',
  Fisherman: 'Pescador',
  Hunter: 'Caçador',
  'Royal Giant': 'Gigante Real',
  'Lava Hound': 'Sabuichão de Lava',
  'Mega Minion': 'Mega Minotauro',
  Tombstone: 'Lápide',
  Cannon: 'Canhão',
  // Adições de cartas que podem vir da API
  Barbarian: 'Bárbaro',
  Bats: 'Morcegos',
  'Fire Spirit': 'Espírito de Fogo',
  Goblins: 'Goblins',
  'Spear Goblins': 'Goblins de Lança',
  Goblin: 'Goblin',
  Guards: 'Guardas',
  'Archer Queen': 'Rainha Arqueira',
  'Baby Dragon': 'Dragãozinho',
  'Bomber': 'Bombeiro',
  'Dark Goblin': 'Goblin Sombrio',
  'Golem': 'Golem',
  'Mini P.E.K.K.A': 'Mini P.E.K.K.A',
  'Musketeer': 'Mosqueteira',
  'Three Musketeers': 'Três Mosqueteiras',
  'Inferno Dragon': 'Dragão do Inferno',
  'Lumberjack': 'Lenhador',
  'Spear': 'Lança',
  'Guards': 'Guardas',
  'Bomb Tower': 'Torre de Bombas',
  'Bookeeper': 'Arendador',
  'Crown Tower': 'Torre de Coroa',
  'Sparky': 'Centelha',
  'Tornado': 'Tornado',
  'Heal Spirit': 'Espírito de Cura',
  'Earthquake': 'Terremoto',
  'Barbarian Hut': 'Cabana de Bárbaros',
  'Inferno Tower': 'Torre do Inferno',
  'Mirror': 'Espelho',
  'Rage': 'Fúria',
  'Healing': 'Cura',
  'Clone': 'Clone',
  'Build': 'Construção',
  'Cloning': 'Clonagem',
  'Freeze': 'Congelação',
  'Graveyard': 'Cemitério',
  'Goblin Giant': 'Goblin Gigante',
  'Night Witch': 'Bruxa Noturna',
  'Inferno': 'Inferno',
  'Stone': 'Pedra',
  'Bridge': 'Ponte',
  'Mirror': 'Espelho',
  'Log': 'Tronco'
};

export function translateCardName(englishName: string): string {
  // Remover (Evolução), (Hero), etc. para tradução
  const baseName = englishName.replace(/\s*\([^)]*\)/g, '').trim();
  const translated = CARD_TRANSLATIONS[baseName] || baseName;
  
  // Readicionar o modificador em português se houver
  if (englishName.includes('(Evolução)')) {
    return `${translated} (Evolução)`;
  }
  if (englishName.includes('(Hero)')) {
    return `${translated} (Herói)`;
  }
  
  return translated;
}

export function translateCardNames(names: string[]): string[] {
  return names.map(translateCardName);
}
