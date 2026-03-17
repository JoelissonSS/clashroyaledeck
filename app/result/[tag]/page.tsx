import Link from 'next/link';
import { fetchPlayer } from '@/lib/api';
import { generateDecksWithGemini } from '@/lib/gemini-deck-generator';
import { suggestUpgrades } from '@/lib/upgrade';
import { ResultClient } from '@/components/result-client';

export default async function ResultPage({
  params,
}: {
  params: { tag: string };
}) {
  const tag = `#${params.tag}`;

  try {
    const player = await fetchPlayer(tag);
    const decksWithStrategy = await generateDecksWithGemini(
      player.cards,
      player.name,
      player.trophies,
      { variationSeed: Math.random() }, // Seed aleatório para primeira geração
    );
    const decks = decksWithStrategy.map((d) => d.deck) as any;
    const upgrades = suggestUpgrades(player.cards, player.gold, decks);

    return (
      <div className="mx-auto w-full min-h-screen bg-slate-950 p-3 sm:p-4 md:p-8">
        <div className="mx-auto max-w-2xl lg:max-w-6xl">
          <Link
            href="/"
            className="inline-block text-sm text-indigo-300 hover:text-indigo-200 transition-colors"
          >
            ← Search another player
          </Link>

          <section className="mt-4 rounded-xl border border-slate-800 bg-slate-900 p-4 sm:p-6">
            <h1 className="text-2xl sm:text-3xl font-bold">{player.name}</h1>
            <div className="mt-3 space-y-1 text-xs sm:text-sm text-slate-300">
              <p>{player.tag}</p>
              <p className="flex flex-wrap gap-4">
                <span>🏆 {player.trophies} trophies</span>
                <span>💰 Gold: {player.gold.toLocaleString()}</span>
              </p>
            </div>
          </section>

          <ResultClient
            tag={tag}
            playerName={player.name}
            playerTag={player.tag}
            playerTrophies={player.trophies}
            playerGold={player.gold}
            initialDecks={decksWithStrategy}
            upgrades={upgrades}
          />
        </div>
      </div>
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';

    return (
      <div className="mx-auto mt-20 max-w-xl rounded-xl border border-rose-900 bg-rose-950/40 p-6">
        <h1 className="text-xl font-semibold text-rose-200">
          Unable to load player
        </h1>
        <p className="mt-2 text-sm text-rose-300">{message}</p>
        <Link
          href="/"
          className="mt-6 inline-block text-sm text-indigo-300 hover:text-indigo-200"
        >
          ← Back to search
        </Link>
      </div>
    );
  }
}
