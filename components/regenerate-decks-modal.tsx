'use client';

import { useState } from 'react';
import { DeckWithStrategy } from '@/lib/gemini-deck-generator';

interface RegeneratDecksModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (selectedIndices: number[]) => Promise<void>;
  decks: DeckWithStrategy[];
}

export function RegenerateDecksModal({
  isOpen,
  onClose,
  onConfirm,
  decks,
}: RegeneratDecksModalProps) {
  const [selectedDecks, setSelectedDecks] = useState<Set<number>>(new Set());
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const toggleDeck = (index: number) => {
    const newSelected = new Set(selectedDecks);
    if (newSelected.has(index)) {
      newSelected.delete(index);
    } else {
      newSelected.add(index);
    }
    setSelectedDecks(newSelected);
  };

  const toggleAll = () => {
    if (selectedDecks.size === decks.length) {
      setSelectedDecks(new Set());
    } else {
      setSelectedDecks(new Set(decks.map((_, i) => i)));
    }
  };

  const handleConfirm = async () => {
    if (selectedDecks.size === 0) return;

    setIsLoading(true);
    try {
      await onConfirm(Array.from(selectedDecks));
      setSelectedDecks(new Set());
      onClose();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-sm rounded-xl border border-slate-700 bg-slate-900 p-6 shadow-xl">
        <h2 className="text-xl font-bold text-slate-100">Regenerate Decks</h2>
        <p className="mt-2 text-sm text-slate-400">
          Select which decks you want to regenerate:
        </p>

        <div className="mt-6 space-y-3">
          <button
            onClick={toggleAll}
            className="w-full rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-slate-700 transition-colors"
          >
            {selectedDecks.size === decks.length
              ? 'Deselect All'
              : 'Select All'}
          </button>

          <div className="space-y-2 border-t border-slate-700 pt-4">
            {decks.map((deck, index) => (
              <label
                key={index}
                className="flex cursor-pointer items-center gap-3 rounded-lg p-3 hover:bg-slate-800 transition-colors"
              >
                <input
                  type="checkbox"
                  checked={selectedDecks.has(index)}
                  onChange={() => toggleDeck(index)}
                  className="h-4 w-4 rounded border-slate-600 accent-indigo-500"
                />
                <div className="flex-1">
                  <p className="font-medium text-slate-200">{deck.name}</p>
                  <p className="text-xs text-slate-400">{deck.strategy}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button
            onClick={onClose}
            disabled={isLoading}
            className="flex-1 rounded-lg border border-slate-600 px-4 py-3 text-sm font-medium text-slate-300 hover:bg-slate-800 transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={isLoading || selectedDecks.size === 0}
            className="flex-1 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-medium text-white hover:bg-indigo-700 transition-colors disabled:opacity-50"
          >
            {isLoading ? 'Generating...' : 'Regenerate'}
          </button>
        </div>
      </div>
    </div>
  );
}
