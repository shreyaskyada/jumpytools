import { X, ListChecks } from 'lucide-react';
import type { FlagEntry, ScanSummary } from '@repo/engines/red-flag-checker';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { VERDICT_STYLES } from './verdict-styles';
import { SafetyNote } from './SafetyNote';

const LEVEL_STYLES: Record<ScanSummary['level'], string> = {
  empty: 'text-muted-foreground',
  healthy: 'text-emerald-600 dark:text-emerald-400',
  mixed: 'text-amber-600 dark:text-amber-400',
  concerning: 'text-rose-600 dark:text-rose-400',
  serious: 'text-rose-700 dark:text-rose-300',
};

export function ScanPanel({ scan, summary, onRemove, onClear }: {
  scan: FlagEntry[];
  summary: ScanSummary;
  onRemove: (id: string) => void;
  onClear: () => void;
}) {
  const total = scan.length || 1;
  return (
    <Card className="border border-border/80 bg-card shadow-xs">
      <div className="px-5 py-4 border-b border-border/60 flex items-center justify-between">
        <h3 className="text-sm font-semibold flex items-center gap-2 text-foreground">
          <ListChecks className="h-4 w-4 text-violet-500" /> Your scan ({scan.length})
        </h3>
        {scan.length > 0 && (
          <Button size="xs" variant="ghost" onClick={onClear}>Clear</Button>
        )}
      </div>
      <CardContent className="p-5 flex flex-col gap-4">
        <div className="flex h-3 rounded-full overflow-hidden bg-muted" aria-hidden>
          <div className="bg-rose-500" style={{ width: `${(summary.red / total) * 100}%` }} />
          <div className="bg-amber-400" style={{ width: `${(summary.depends / total) * 100}%` }} />
          <div className="bg-emerald-500" style={{ width: `${(summary.green / total) * 100}%` }} />
        </div>
        <div className="flex justify-between text-xs font-semibold">
          <span>🚩 {summary.red} red</span>
          <span>🟡 {summary.depends} depends</span>
          <span>💚 {summary.green} green</span>
        </div>
        <div>
          <p className={cn('font-bold', LEVEL_STYLES[summary.level])}>{summary.title}</p>
          <p className="text-sm text-muted-foreground mt-1">{summary.message}</p>
        </div>
        {summary.hasSafetyConcern && <SafetyNote />}
        {scan.length > 0 ? (
          <ul className="flex flex-col gap-1.5">
            {scan.map((e) => (
              <li key={e.id} className="flex items-start justify-between gap-2 text-sm rounded-md border border-border/60 px-3 py-2">
                <span>
                  {VERDICT_STYLES[e.verdict].emoji} {e.behavior}
                </span>
                <button type="button" onClick={() => onRemove(e.id)} aria-label={`Remove ${e.behavior}`} className="text-muted-foreground hover:text-foreground cursor-pointer">
                  <X className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-muted-foreground">Check behaviors and press “Add to scan” to build an overall picture. One moment rarely tells the whole story.</p>
        )}
      </CardContent>
    </Card>
  );
}
