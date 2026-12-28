import { CheckCircle2, XCircle } from 'lucide-react';
import type { ContrastCheck } from '@repo/engines/aesthetic-color-palette';
import { cn } from '@/lib/utils';

export function ContrastChecks({ checks }: { checks: ContrastCheck[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {checks.map((c) => (
        <li key={c.id} className="flex items-center gap-3 rounded-lg border border-border/60 px-3 py-2">
          <span
            className="h-8 w-12 shrink-0 rounded-md grid place-items-center text-xs font-bold border border-border/40"
            style={{ backgroundColor: c.background, color: c.foreground }}
          >
            Aa
          </span>
          <span className="flex-1 min-w-0">
            <span className="block text-xs font-semibold text-foreground">{c.label}</span>
            <span className="block text-[11px] text-muted-foreground">needs {c.required}:1</span>
          </span>
          <span className="text-sm font-mono tabular-nums text-foreground">{c.ratio.toFixed(2)}:1</span>
          <span
            className={cn(
              'flex items-center gap-1 text-[11px] font-bold rounded-full px-2 py-0.5',
              c.passes ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400' : 'bg-rose-500/10 text-rose-700 dark:text-rose-400'
            )}
          >
            {c.passes ? <CheckCircle2 className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
            {c.passes ? c.rating : 'Fail'}
          </span>
        </li>
      ))}
    </ul>
  );
}
