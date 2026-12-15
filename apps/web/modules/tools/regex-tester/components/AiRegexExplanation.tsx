'use client';

import { AlertCircle, AlertTriangle, Check, Loader2, Sparkles, X } from 'lucide-react';
import type { RegexAiExplainState, RegexExampleCheck } from '@repo/engines/regex-tester';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface AiRegexExplanationProps {
  explain: RegexAiExplainState;
  /** True when `explain` belongs to the pattern currently in the tester. */
  isCurrent: boolean;
  canExplain: boolean;
  onExplain: () => void;
}

function ExampleRow({ example }: { example: RegexExampleCheck }) {
  const aiWasRight = example.expectedMatch === example.actualMatch;
  return (
    <li className="flex flex-wrap items-center gap-2 text-xs">
      {example.actualMatch ? (
        <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" aria-label="Matches" />
      ) : (
        <X className="h-3.5 w-3.5 shrink-0 text-rose-500" aria-label="Does not match" />
      )}
      <code className="font-mono bg-muted/60 rounded px-1.5 py-0.5 break-all">{example.text}</code>
      {!aiWasRight && (
        <span className="text-amber-600 dark:text-amber-400">
          AI said this {example.expectedMatch ? 'matches' : "doesn't match"}, but it{' '}
          {example.actualMatch ? 'does' : "doesn't"}
        </span>
      )}
    </li>
  );
}

export function AiRegexExplanation({ explain, isCurrent, canExplain, onExplain }: AiRegexExplanationProps) {
  const isLoading = isCurrent && explain.status === 'loading';
  const explanation = isCurrent && explain.status === 'success' ? explain.explanation : null;
  const matches = explain.examples.filter((example) => example.expectedMatch);
  const nonMatches = explain.examples.filter((example) => !example.expectedMatch);

  return (
    <div className="border border-border bg-card rounded-xl p-5 flex flex-col gap-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4.5 w-4.5 text-primary" />
          <h3 className="text-sm font-bold text-foreground">Plain-English Explanation</h3>
          <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
            AI
          </Badge>
        </div>
        <Button variant="outline" size="sm" onClick={onExplain} disabled={!canExplain || isLoading}>
          {isLoading ? <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" /> : <Sparkles className="mr-1.5 h-3.5 w-3.5" />}
          {isLoading ? 'Explaining…' : explanation ? 'Explain again' : 'Explain with AI'}
        </Button>
      </div>

      {!explanation && !isLoading && !(isCurrent && explain.status === 'error') && (
        <p className="text-xs text-muted-foreground">
          {canExplain
            ? 'Get a plain-English summary, a piece-by-piece breakdown, example matches checked against the real engine, and warnings about common mistakes.'
            : 'Enter a valid pattern above to explain it.'}
        </p>
      )}

      {isCurrent && explain.status === 'error' && explain.error && (
        <p role="alert" className="flex items-start gap-1.5 text-xs text-destructive">
          <AlertCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
          {explain.error}
        </p>
      )}

      {explanation && (
        <div className="flex flex-col gap-4">
          <p className="text-sm text-foreground leading-relaxed">{explanation.summary}</p>

          {explanation.parts.length > 0 && (
            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                Breakdown
              </span>
              <ul className="flex flex-col gap-1.5">
                {explanation.parts.map((part, index) => (
                  <li key={index} className="flex items-start gap-2 text-xs">
                    <code className="font-mono font-semibold text-primary bg-primary/5 rounded px-1.5 py-0.5 shrink-0 break-all max-w-[50%]">
                      {part.token}
                    </code>
                    <span className="text-muted-foreground pt-0.5">{part.meaning}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {explain.examples.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {matches.length > 0 && (
                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                    Should match
                  </span>
                  <ul className="flex flex-col gap-1.5">
                    {matches.map((example, index) => (
                      <ExampleRow key={index} example={example} />
                    ))}
                  </ul>
                </div>
              )}
              {nonMatches.length > 0 && (
                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                    Should not match
                  </span>
                  <ul className="flex flex-col gap-1.5">
                    {nonMatches.map((example, index) => (
                      <ExampleRow key={index} example={example} />
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {explanation.warnings.length > 0 && (
            <ul className="flex flex-col gap-1.5 rounded-lg border border-amber-500/25 bg-amber-500/5 p-3">
              {explanation.warnings.map((warning, index) => (
                <li key={index} className="flex items-start gap-2 text-xs text-amber-800 dark:text-amber-300">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                  {warning}
                </li>
              ))}
            </ul>
          )}

          <p className="text-[11px] text-muted-foreground">
            Examples are re-checked in your browser with the real RegExp engine. Only the pattern and
            flags were sent to Anthropic&apos;s Claude.
          </p>
        </div>
      )}
    </div>
  );
}
