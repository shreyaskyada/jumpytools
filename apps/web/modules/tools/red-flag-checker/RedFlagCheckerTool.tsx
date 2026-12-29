'use client';

import type { ReactNode } from 'react';
import { Search, Gamepad2, ShieldQuestion } from 'lucide-react';
import {
  useRedFlagChecker,
  TOOL_METADATA,
  TOOL_FAQS,
  TOOL_ABOUT,
  TOOL_GUIDE,
  EXAMPLE_PROMPTS,
  MAX_INPUT_LENGTH,
  type FlagContext,
} from '@repo/engines/red-flag-checker';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { FlagResultCard } from './components/FlagResultCard';
import { ScanPanel } from './components/ScanPanel';
import { QuizPanel } from './components/QuizPanel';

const CONTEXTS: { id: FlagContext | undefined; label: string }[] = [
  { id: undefined, label: 'Any' },
  { id: 'dating', label: 'Dating' },
  { id: 'friendship', label: 'Friendship' },
  { id: 'work', label: 'Work' },
];

export function RedFlagCheckerTool() {
  const tool = useRedFlagChecker();
  const { state } = tool;

  return (
    <ToolLayout metadata={TOOL_METADATA} faqs={TOOL_FAQS} aboutParagraphs={TOOL_ABOUT} guide={TOOL_GUIDE}>
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-lg border border-border p-1 bg-muted/30" role="tablist">
            <TabButton active={state.mode === 'check'} onClick={() => tool.setMode('check')} icon={<Search className="h-3.5 w-3.5" />}>
              Check a behavior
            </TabButton>
            <TabButton active={state.mode === 'quiz'} onClick={() => tool.setMode('quiz')} icon={<Gamepad2 className="h-3.5 w-3.5" />}>
              Quiz mode
            </TabButton>
          </div>
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-muted-foreground font-semibold mr-1">Context:</span>
            {CONTEXTS.map((c) => (
              <button
                key={c.label}
                type="button"
                onClick={() => tool.setContext(c.id)}
                className={cn(
                  'rounded-full border px-3 py-1 cursor-pointer',
                  state.context === c.id ? 'border-violet-500 bg-violet-500/10 font-semibold text-foreground' : 'border-border text-muted-foreground hover:bg-muted'
                )}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-6 items-start">
          <div className="flex flex-col gap-5">
            {state.mode === 'check' ? (
              <>
                <form
                  className="flex flex-col gap-3"
                  onSubmit={(e) => {
                    e.preventDefault();
                    tool.check();
                  }}
                >
                  <label htmlFor="behavior" className="text-sm font-semibold text-foreground">
                    What do they do?
                  </label>
                  <div className="flex gap-2">
                    <Input
                      id="behavior"
                      value={state.input}
                      maxLength={MAX_INPUT_LENGTH}
                      onChange={(e) => tool.setInput(e.target.value)}
                      placeholder="e.g. checks my phone when I’m asleep"
                      className="h-11 flex-1"
                      aria-invalid={!!state.error}
                    />
                    <Button type="submit" className="h-11 px-5">Check</Button>
                  </div>
                  {state.error && <p className="text-xs text-destructive">{state.error}</p>}
                  <div className="flex flex-wrap gap-2">
                    {EXAMPLE_PROMPTS.map((p) => (
                      <button key={p} type="button" onClick={() => tool.check(p)} className="text-xs rounded-full border border-border px-3 py-1 hover:bg-muted cursor-pointer text-muted-foreground">
                        {p}
                      </button>
                    ))}
                  </div>
                </form>

                {state.result ? (
                  <FlagResultCard
                    result={state.result}
                    inScan={!!state.result.match && state.scan.some((e) => e.id === state.result?.match?.id)}
                    onAdd={tool.addToScan}
                    onPick={tool.pickEntry}
                  />
                ) : (
                  <div className="rounded-2xl border border-dashed border-border py-12 px-6 text-center flex flex-col items-center gap-2">
                    <ShieldQuestion className="h-10 w-10 text-muted-foreground/60" />
                    <p className="font-semibold text-foreground">Type a behavior or tap an example</p>
                    <p className="text-sm text-muted-foreground max-w-md">
                      You’ll get a verdict — red, green or “it depends” — with the reasoning behind it and what you can do next.
                    </p>
                  </div>
                )}
              </>
            ) : (
              <QuizPanel
                card={state.quiz.card}
                index={state.quiz.index}
                total={state.quiz.deck.length}
                guess={state.quiz.guess}
                correct={state.quiz.correct}
                streak={state.quiz.streak}
                bestStreak={state.quiz.bestStreak}
                done={state.quiz.done}
                rank={state.quiz.rank}
                onAnswer={tool.answer}
                onNext={tool.nextCard}
                onRestart={tool.restartQuiz}
              />
            )}
          </div>

          <ScanPanel scan={state.scan} summary={state.summary} onRemove={tool.removeFromScan} onClear={tool.clearScan} />
        </div>
        <p className="text-[11px] text-muted-foreground">
          For education and entertainment. Verdicts describe common patterns, not your specific relationship. If you feel unsafe, contact local emergency services.
        </p>
      </div>
    </ToolLayout>
  );
}

function TabButton({ active, onClick, icon, children }: { active: boolean; onClick: () => void; icon: ReactNode; children: ReactNode }) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        'flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium cursor-pointer',
        active ? 'bg-background shadow-xs text-foreground' : 'text-muted-foreground hover:text-foreground'
      )}
    >
      {icon} {children}
    </button>
  );
}

export default RedFlagCheckerTool;
