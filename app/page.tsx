'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const [tag, setTag] = useState('');
  const router = useRouter();

  return (
    <section className="mx-auto flex min-h-screen w-full max-w-3xl flex-col items-center justify-center px-4">
      <div className="w-full rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl">
        <h1 className="text-2xl font-bold">Clash Royale Deck & Progression Optimizer</h1>
        <p className="mt-2 text-sm text-slate-300">Enter your player tag to generate 4 deterministic war decks and card upgrade priorities.</p>

        <form
          className="mt-6 flex flex-col gap-3 sm:flex-row"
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
          />
          <button
            type="submit"
            className="rounded-lg bg-indigo-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400"
          >
            Generate Decks
          </button>
        </form>
      </div>
    </section>
  );
}
