import { Card } from '@/types/card';

type Props = {
  card: Pick<Card, 'name' | 'level' | 'elixir' | 'rarity'>;
};

export function CardPill({ card }: Props) {
  return (
    <div className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs">
      <p className="truncate font-semibold text-slate-100">{card.name}</p>
      <div className="mt-1 flex items-center justify-between text-slate-300">
        <span>Lvl {card.level}</span>
        <span>{card.elixir}⚡</span>
      </div>
      <p className="mt-1 uppercase text-[10px] text-slate-400">{card.rarity}</p>
    </div>
  );
}
