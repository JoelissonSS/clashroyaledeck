'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const [tag, setTag] = useState('');
  const router = useRouter();

  return (
    <section className="min-h-screen w-full bg-slate-950 flex flex-col items-center justify-center px-3 py-6 sm:px-4">
      <div className="w-full max-w-xl rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-8 shadow-xl">
        <h1 className="text-2xl sm:text-3xl font-bold">
          Clash Royale Deck Optimizer
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-300">
          Enter your player tag to generate 4 optimized war decks and upgrade
          priorities.
        </p>

        <form
          className="mt-6 sm:mt-8 flex flex-col gap-2 sm:flex-row sm:gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            if (!tag.trim()) {
              return;
            }
            router.push(`/result/${encodeURIComponent(tag.replace('#', ''))}`);
          }}
        >
          <input
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-sm outline-none ring-indigo-500 transition focus:ring"
            value={tag}
            onChange={(event) => setTag(event.target.value)}
            placeholder="#ABC123"
            autoFocus
          />
          <button
            type="submit"
            className="rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500 active:bg-indigo-700 whitespace-nowrap"
          >
            Generate
          </button>
        </form>

        <p className="mt-4 text-xs text-slate-400">
          💡 Tip: Copy the deck code and paste it in-game to use the deck
          immediately.
        </p>
      </div>
    </section>
  );
}
