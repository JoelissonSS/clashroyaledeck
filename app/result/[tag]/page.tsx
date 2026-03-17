import Link from 'next/link';
import { fetchPlayer } from '@/lib/api';
import { scoreCards } from '@/lib/scoring';
import { generateWarDecks } from '@/lib/deck-generator';
import { suggestUpgrades } from '@/lib/upgrade';
import { CardPill } from '@/components/card-pill';

export default async function ResultPage({ params }: { params: { tag: string } }) {
  const tag = `#${params.tag}`;

  try {
    const player = await fetchPlayer(tag);
    const scoredCards = scoreCards(player.cards);
    const decks = generateWarDecks(scoredCards);
    const upgrades = suggestUpgrades(player.cards, player.gold, decks);

    return (
      <div className="mx-auto w-full max-w-6xl p-4 sm:p-8">
        <Link href="/" className="text-sm text-indigo-300 hover:text-indigo-200">
          ← Search another player
        </Link>

        <section className="mt-4 rounded-xl border border-slate-800 bg-slate-900 p-5">
          <h1 className="text-xl font-bold">{player.name}</h1>
          <p className="text-sm text-slate-300">
            {player.tag} · {player.trophies} trophies · Gold: {player.gold.toLocaleString()}
          </p>
        </section>

        <section className="mt-6">
          <h2 className="mb-3 text-lg font-semibold">Generated War Decks</h2>
          <div className="space-y-4">
            {decks.map((deck, index) => (
              <div key={`deck-${index}`} className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                <h3 className="mb-3 text-sm font-semibold text-slate-200">Deck {index + 1}</h3>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
                  {deck.map((card) => (
                    <CardPill key={card.id} card={card} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="mb-3 text-lg font-semibold">Upgrade Suggestions</h2>
          <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-slate-800 text-slate-300">
                <tr>
                  <th className="px-4 py-3">Card</th>
                  <th className="px-4 py-3">Priority</th>
                  <th className="px-4 py-3">Cost</th>
                  <th className="px-4 py-3">Reason</th>
                </tr>
              </thead>
              <tbody>
                {upgrades.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-4 text-slate-400">
                      No immediate upgrades available.
                    </td>
                  </tr>
                ) : (
                  upgrades.map((upgrade) => (
                    <tr key={upgrade.card.id} className="border-b border-slate-800/80">
                      <td className="px-4 py-3">{upgrade.card.name}</td>
                      <td className="px-4 py-3">{upgrade.priority}</td>
                      <td className="px-4 py-3">{upgrade.upgradeCost.toLocaleString()}</td>
                      <td className="px-4 py-3 text-slate-300">{upgrade.reason}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';

    return (
      <div className="mx-auto mt-20 max-w-xl rounded-xl border border-rose-900 bg-rose-950/40 p-6">
        <h1 className="text-xl font-semibold text-rose-200">Unable to load player</h1>
        <p className="mt-2 text-sm text-rose-300">{message}</p>
        <Link href="/" className="mt-6 inline-block text-sm text-indigo-300 hover:text-indigo-200">
          ← Back to search
        </Link>
      </div>
    );
  }
}
