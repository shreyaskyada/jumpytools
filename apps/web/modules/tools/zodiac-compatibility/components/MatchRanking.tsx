import type { RankedMatch, ZodiacSign } from '@repo/engines/zodiac-compatibility';
import { cn } from '@/lib/utils';

interface MatchRankingProps {
  sign: ZodiacSign;
  ranking: RankedMatch[];
  highlightId: string;
  onPick: (id: RankedMatch['sign']['id']) => void;
}

function barColor(score: number) {
  if (score >= 80) return 'bg-emerald-500';
  if (score >= 65) return 'bg-sky-500';
  if (score >= 52) return 'bg-amber-500';
  return 'bg-rose-500';
}

export function MatchRanking({ sign, ranking, highlightId, onPick }: MatchRankingProps) {
  return (
    <ol className="flex flex-col gap-1.5">
      {ranking.map((m, i) => (
        <li key={m.sign.id}>
          <button
            type="button"
            onClick={() => onPick(m.sign.id)}
            title={`Compare ${sign.name} with ${m.sign.name}`}
            className={cn(
              'w-full grid grid-cols-[1.5rem_7.5rem_1fr_2.5rem] items-center gap-2 rounded-md px-2 py-1.5 text-xs text-left cursor-pointer hover:bg-muted/60',
              m.sign.id === highlightId && 'bg-violet-500/10 ring-1 ring-violet-500/40'
            )}
          >
            <span className="text-muted-foreground tabular-nums">{i + 1}.</span>
            <span className="font-medium text-foreground truncate">
              {m.sign.symbol} {m.sign.name}
            </span>
            <span className="h-2 rounded-full bg-muted overflow-hidden">
              <span className={cn('block h-full rounded-full', barColor(m.overall))} style={{ width: `${m.overall}%` }} />
            </span>
            <span className="text-right font-semibold tabular-nums text-foreground">{m.overall}%</span>
          </button>
        </li>
      ))}
    </ol>
  );
}
