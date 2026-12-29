import { Plus, Check } from 'lucide-react';
import type { CheckResult, FlagEntry } from '@repo/engines/red-flag-checker';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { VERDICT_STYLES } from './verdict-styles';
import { SafetyNote } from './SafetyNote';

interface FlagResultCardProps {
  result: CheckResult;
  inScan: boolean;
  onAdd: (entry: FlagEntry) => void;
  onPick: (entry: FlagEntry) => void;
}

export function FlagResultCard({ result, inScan, onAdd, onPick }: FlagResultCardProps) {
  const { match } = result;

  if (!match) {
    return (
      <div className="rounded-2xl border border-dashed border-border p-6 flex flex-col gap-3">
        <p className="font-semibold text-foreground">No close match for “{result.input}”.</p>
        <p className="text-sm text-muted-foreground">
          Try describing what they do, e.g. “cancels plans last minute” rather than “he’s unreliable”.
          {result.alternatives.length > 0 && ' Or did you mean one of these?'}
        </p>
        <Suggestions entries={result.alternatives} onPick={onPick} />
      </div>
    );
  }

  const style = VERDICT_STYLES[match.verdict];
  return (
    <div className="flex flex-col gap-4">
      <div className={cn('rounded-2xl border p-6 flex flex-col gap-4', style.box)} aria-live="polite">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className={cn('text-2xl font-black flex items-center gap-2', style.text)}>
              <span aria-hidden>{style.emoji}</span> {result.negatedGreen ? 'Opposite of a green flag' : style.label}
            </p>
            <p className="text-base font-semibold text-foreground mt-1">
              {result.negatedGreen ? `Not: ${match.behavior.toLowerCase()}` : match.behavior}
            </p>
          </div>
          <span className="text-[11px] rounded-full border border-border bg-background px-2 py-0.5 text-muted-foreground capitalize">
            {match.category} · {result.confidence} match
          </span>
        </div>
        {result.negatedGreen && (
          <p className="text-sm text-foreground/90">
            You described the absence of a green flag. Missing it once is normal; consistently missing it is worth a conversation.
          </p>
        )}
        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="font-semibold text-foreground mb-1">Why</p>
            <p className="text-foreground/85 leading-relaxed">{match.why}</p>
          </div>
          <div>
            <p className="font-semibold text-foreground mb-1">What to do</p>
            <p className="text-foreground/85 leading-relaxed">{match.whatToDo}</p>
          </div>
        </div>
        <div>
          <Button variant="outline" onClick={() => onAdd(match)} disabled={inScan} className="gap-1.5">
            {inScan ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
            {inScan ? 'In your scan' : 'Add to scan'}
          </Button>
        </div>
      </div>
      {match.safety && <SafetyNote />}
      {result.alternatives.length > 0 && result.confidence !== 'high' && (
        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold text-muted-foreground">Not quite it? Did you mean:</p>
          <Suggestions entries={result.alternatives} onPick={onPick} />
        </div>
      )}
    </div>
  );
}

function Suggestions({ entries, onPick }: { entries: FlagEntry[]; onPick: (e: FlagEntry) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {entries.map((e) => (
        <button
          key={e.id}
          type="button"
          onClick={() => onPick(e)}
          className="text-xs rounded-full border border-border px-3 py-1 hover:bg-muted cursor-pointer text-left"
        >
          {VERDICT_STYLES[e.verdict].emoji} {e.behavior}
        </button>
      ))}
    </div>
  );
}
