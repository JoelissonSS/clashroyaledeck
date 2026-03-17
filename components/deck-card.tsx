'use client';

import { useState } from 'react';
import { Card } from '@/types/card';
import { CardPill } from './card-pill';

interface DeckCardProps {
  deck: Card[];
  deckNumber: number;
  strategy?: string;
  name?: string;
}

export function DeckCard({ deck, deckNumber, strategy, name }: DeckCardProps) {
  const [copied, setCopied] = useState(false);

  const copyDeckToClipboard = async () => {
    // Formato nativo do Clash Royale: ID das cartas separadas por vírgula
    const deckString = deck.map((card) => card.id).join(',');

    try {
      await navigator.clipboard.writeText(deckString);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy deck:', err);
    }
  };

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-3 sm:p-4">
      <div className="mb-3 flex items-start justify-between gap-2">
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-slate-200 sm:text-base">
            {name || `Deck ${deckNumber}`}
          </h3>
          {strategy && (
            <p className="mt-1 text-xs sm:text-sm text-slate-400">{strategy}</p>
          )}
        </div>
        <button
          onClick={copyDeckToClipboard}
          className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors sm:px-4 sm:py-2 sm:text-sm ${
            copied
              ? 'bg-green-600 text-white'
              : 'bg-indigo-600 text-white hover:bg-indigo-700'
          }`}
        >
          {copied ? '✓ Copied' : 'Copy'}
        </button>
      </div>
      <div className="grid grid-cols-4 gap-1 sm:grid-cols-4 sm:gap-2 lg:grid-cols-8">
        {deck.map((card) => (
          <CardPill key={card.id} card={card} />
        ))}
      </div>
    </div>
  );
}
