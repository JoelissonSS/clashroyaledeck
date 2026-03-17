'use client';

import { useState } from 'react';
import { Card, UpgradeSuggestion } from '@/types/card';
import { DeckWithStrategy } from '@/lib/gemini-deck-generator';
import { DeckCard } from '@/components/deck-card';
import { RegenerateDecksModal } from '@/components/regenerate-decks-modal';
import { translateCardName } from '@/lib/card-translations';

interface ResultClientProps {
  tag: string;
  playerName: string;
  playerTag: string;
  playerTrophies: number;
  playerGold: number;
  initialDecks: DeckWithStrategy[];
  upgrades: UpgradeSuggestion[];
}

export function ResultClient({
  tag,
  playerName,
  playerTag,
  playerTrophies,
  playerGold,
  initialDecks,
  upgrades,
}: ResultClientProps) {
  const [decks, setDecks] = useState<DeckWithStrategy[]>(initialDecks);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);

  const handleRegenerate = async (selectedIndices: number[]) => {
    setIsRegenerating(true);
    try {
      const response = await fetch('/api/regenerate-decks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tag, deckIndices: selectedIndices }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to regenerate decks');
      }

      const data = await response.json();

      // Atualizar apenas os decks selecionados
      setDecks((prevDecks) => {
        const updatedDecks = [...prevDecks];
        selectedIndices.forEach((deckIndex, newDeckIndex) => {
          updatedDecks[deckIndex] = data.decks[newDeckIndex];
        });
        return updatedDecks;
      });
    } catch (error) {
      console.error('Error regenerating decks:', error);
      alert(
        `Error: ${error instanceof Error ? error.message : 'Failed to regenerate decks'}`,
      );
    } finally {
      setIsRegenerating(false);
    }
  };

  return (
    <>
      <section className="mt-6 sm:mt-8">
        <div className="flex items-center justify-between mb-4 gap-3">
          <h2 className="text-xl sm:text-2xl font-semibold">
            Generated War Decks
          </h2>
          <button
            onClick={() => setIsModalOpen(true)}
            disabled={isRegenerating}
            className="whitespace-nowrap rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors disabled:opacity-50"
          >
            🔄 Regenerate
          </button>
        </div>
        <div className="space-y-3 sm:space-y-4">
          {decks.map((deckData, index) => (
            <DeckCard
              key={`deck-${index}`}
              deck={deckData.deck}
              deckNumber={index + 1}
              name={deckData.name}
              strategy={deckData.strategy}
            />
          ))}
        </div>
      </section>

      <section className="mt-8 sm:mt-10">
        <h2 className="mb-4 text-xl sm:text-2xl font-semibold">
          Upgrade Suggestions
        </h2>
        <div className="rounded-xl border border-slate-800 bg-slate-900 overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="border-b border-slate-800 bg-slate-800/50">
              <tr>
                <th className="px-3 sm:px-4 py-3 font-semibold text-slate-300">
                  Card
                </th>
                <th className="px-3 sm:px-4 py-3 font-semibold text-slate-300">
                  Priority
                </th>
                <th className="px-3 sm:px-4 py-3 font-semibold text-slate-300">
                  Cost
                </th>
                <th className="px-3 sm:px-4 py-3 font-semibold text-slate-300 hidden sm:table-cell">
                  Reason
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {upgrades.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-3 sm:px-4 py-4 text-center text-slate-400"
                  >
                    No upgrades needed
                  </td>
                </tr>
              ) : (
                upgrades.map((upgrade) => (
                  <tr
                    key={upgrade.card.id}
                    className="hover:bg-slate-800/30 transition-colors"
                  >
                    <td className="px-3 sm:px-4 py-3 font-medium">
                      {translateCardName(upgrade.card.name)}
                    </td>
                    <td className="px-3 sm:px-4 py-3">
                      <span
                        className={`inline-block rounded px-2 py-1 text-xs font-medium ${
                          upgrade.priority === 'HIGH_PRIORITY'
                            ? 'bg-red-900/30 text-red-300'
                            : upgrade.priority === 'MEDIUM'
                              ? 'bg-yellow-900/30 text-yellow-300'
                              : 'bg-green-900/30 text-green-300'
                        }`}
                      >
                        {upgrade.priority === 'HIGH_PRIORITY'
                          ? 'High'
                          : upgrade.priority === 'MEDIUM'
                            ? 'Medium'
                            : 'Low'}
                      </span>
                    </td>
                    <td className="px-3 sm:px-4 py-3">
                      {upgrade.upgradeCost.toLocaleString()}
                    </td>
                    <td className="px-3 sm:px-4 py-3 text-slate-400 hidden sm:table-cell">
                      {upgrade.reason}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <RegenerateDecksModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleRegenerate}
        decks={decks}
      />
    </>
  );
}
