import { z } from 'zod';
import { getCardInfo, getMaxLevelByRarity } from '@/lib/card-data';
import { PlayerProfile } from '@/types/card';

const CARD_SCHEMA = z.object({
  name: z.string(),
  level: z.number(),
  count: z.number().default(0),
  requiredForUpgrade: z.number().optional()
});

const PLAYER_SCHEMA = z.object({
  tag: z.string(),
  name: z.string(),
  trophies: z.number(),
  bestTrophies: z.number().default(0),
  expLevel: z.number().default(0),
  gold: z.number().default(0),
  cards: z.array(CARD_SCHEMA)
});

function normalizeTag(tag: string): string {
  const normalized = tag.trim().toUpperCase();
  return normalized.startsWith('#') ? normalized : `#${normalized}`;
}

export async function fetchPlayer(tag: string): Promise<PlayerProfile> {
  const playerTag = normalizeTag(tag);
  const encodedTag = encodeURIComponent(playerTag);
  const token = process.env.NEXT_PUBLIC_CLASH_API_TOKEN;
  
  if (!token) {
    throw new Error('NEXT_PUBLIC_CLASH_API_TOKEN não está configurada. Configure em .env.local');
  }
  
  const url = `https://api.clashroyale.com/v1/players/${encodedTag}`;

  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
    next: { revalidate: 60 * 15 }
  });

  if (!response.ok) {
    throw new Error(`Could not fetch player (${response.status})`);
  }

  const data = PLAYER_SCHEMA.parse(await response.json());

  return {
    tag: data.tag,
    name: data.name,
    trophies: data.trophies,
    expLevel: data.expLevel,
    bestTrophies: data.bestTrophies,
    gold: data.gold,
    cards: data.cards.map((card) => {
      const info = getCardInfo(card.name);
      return {
        id: info.id,
        name: card.name,
        level: card.level,
        maxLevel: getMaxLevelByRarity(info.rarity),
        count: card.count,
        requiredForNextLevel: card.requiredForUpgrade ?? Number.MAX_SAFE_INTEGER,
        rarity: info.rarity,
        elixir: info.elixir,
        tags: info.tags
      };
    })
  };
}
