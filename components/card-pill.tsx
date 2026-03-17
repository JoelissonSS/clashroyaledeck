import { Card } from '@/types/card';
import { translateCardName } from '@/lib/card-translations';

type Props = {
  card: Pick<Card, 'name' | 'level' | 'elixir' | 'rarity'>;
};

export function CardPill({ card }: Props) {
  return (
    <div className="rounded-lg border border-slate-700 bg-slate-900 px-2 sm:px-3 py-2 text-xs">
      <p className="truncate font-semibold text-slate-100 text-[11px] sm:text-xs">
        {translateCardName(card.name)}
      </p>
      <div className="mt-1 flex items-center justify-between text-slate-300 text-[10px] sm:text-xs">
        <span>L{card.level}</span>
        <span>{card.elixir}⚡</span>
      </div>
      <p className="mt-1 uppercase text-[9px] sm:text-[10px] text-slate-400">
        {card.rarity}
      </p>
    </div>
  );
}
