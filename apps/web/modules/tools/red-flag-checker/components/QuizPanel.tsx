import { Flame, RotateCcw, Trophy } from 'lucide-react';
import type { FlagEntry, QuizRank, Verdict } from '@repo/engines/red-flag-checker';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { VERDICT_STYLES } from './verdict-styles';

interface QuizPanelProps {
  card: FlagEntry | null;
  index: number;
  total: number;
  guess: Verdict | null;
  correct: number;
  streak: number;
  bestStreak: number;
  done: boolean;
  rank: QuizRank;
  onAnswer: (v: Verdict) => void;
  onNext: () => void;
  onRestart: () => void;
}

const CHOICES: Verdict[] = ['red', 'depends', 'green'];

export function QuizPanel(props: QuizPanelProps) {
  const { card, index, total, guess, correct, streak, bestStreak, done, rank, onAnswer, onNext, onRestart } = props;

  if (done || !card) {
    return (
      <Card className="border border-border/80 bg-card shadow-xs">
        <CardContent className="p-8 flex flex-col items-center gap-3 text-center">
          <Trophy className="h-10 w-10 text-amber-500" />
          <p className="text-4xl font-black text-foreground">{correct}/{total}</p>
          <p className="text-lg font-bold text-violet-600 dark:text-violet-400">{rank.title}</p>
          <p className="text-sm text-muted-foreground max-w-sm">{rank.message}</p>
          <p className="text-xs text-muted-foreground">Best streak: {bestStreak}</p>
          <Button onClick={onRestart} className="gap-2 mt-2"><RotateCcw className="h-3.5 w-3.5" /> Play again</Button>
        </CardContent>
      </Card>
    );
  }

  const isCorrect = guess === card.verdict;
  return (
    <Card className="border border-border/80 bg-card shadow-xs">
      <CardContent className="p-6 flex flex-col gap-5">
        <div className="flex justify-between text-xs font-semibold text-muted-foreground">
          <span>Card {index + 1} of {total}</span>
          <span className="flex items-center gap-1"><Flame className="h-3.5 w-3.5 text-orange-500" /> Streak {streak} · Score {correct}</span>
        </div>
        <div className="h-1.5 rounded-full bg-muted overflow-hidden">
          <div className="h-full bg-violet-500 transition-all" style={{ width: `${(index / total) * 100}%` }} />
        </div>
        <p className="text-xl sm:text-2xl font-bold text-foreground text-center py-6 px-2">“{card.behavior}”</p>
        <div className="grid grid-cols-3 gap-2">
          {CHOICES.map((v) => {
            const s = VERDICT_STYLES[v];
            const reveal = guess !== null;
            return (
              <button
                key={v}
                type="button"
                disabled={reveal}
                onClick={() => onAnswer(v)}
                className={cn(
                  'rounded-xl border-2 px-2 py-3 text-sm font-bold transition-colors cursor-pointer disabled:cursor-default',
                  s.button,
                  reveal && v === card.verdict && 'ring-2 ring-offset-2 ring-offset-background ring-current',
                  reveal && v !== card.verdict && v === guess && 'opacity-50 line-through'
                )}
              >
                <span className="block text-xl">{s.emoji}</span>
                {s.label}
              </button>
            );
          })}
        </div>
        {guess && (
          <div className={cn('rounded-xl border p-4 text-sm flex flex-col gap-2', VERDICT_STYLES[card.verdict].box)} aria-live="polite">
            <p className="font-bold text-foreground">
              {isCorrect ? '✅ Correct!' : `❌ It’s ${VERDICT_STYLES[card.verdict].label.toLowerCase()}.`}
            </p>
            <p className="text-foreground/85">{card.why}</p>
            <Button onClick={onNext} className="self-end mt-1">{index + 1 === total ? 'See my score' : 'Next card'}</Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
