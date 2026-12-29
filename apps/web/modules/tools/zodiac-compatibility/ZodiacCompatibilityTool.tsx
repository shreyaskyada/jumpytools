'use client';

import { ArrowLeftRight, Copy, Heart, MessageCircle, Sparkles, Users, Infinity as InfinityIcon, ThumbsUp, AlertTriangle, Lightbulb } from 'lucide-react';
import { toast } from 'sonner';
import {
  useZodiacCompatibility,
  TOOL_METADATA,
  TOOL_FAQS,
  TOOL_ABOUT,
  TOOL_GUIDE,
} from '@repo/engines/zodiac-compatibility';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { SignPicker } from './components/SignPicker';
import { ZodiacWheel } from './components/ZodiacWheel';
import { MatchRanking } from './components/MatchRanking';

const DIMENSIONS = [
  { key: 'love', label: 'Love & attraction', icon: Heart, color: 'bg-pink-500' },
  { key: 'friendship', label: 'Friendship', icon: Users, color: 'bg-sky-500' },
  { key: 'communication', label: 'Communication', icon: MessageCircle, color: 'bg-violet-500' },
  { key: 'longTerm', label: 'Long-term potential', icon: InfinityIcon, color: 'bg-emerald-500' },
] as const;

export function ZodiacCompatibilityTool() {
  const { state, setSign, setFromBirthday, setRankFor, swap } = useZodiacCompatibility();
  const { result, ranking, rankFor } = state;
  const rankSign = rankFor === 'a' ? result.a : result.b;
  const otherSign = rankFor === 'a' ? result.b : result.a;

  const copyResult = async () => {
    try {
      await navigator.clipboard.writeText(state.shareText);
      toast.success('Result copied — paste it anywhere to share');
    } catch {
      toast.error('Could not access the clipboard');
    }
  };

  return (
    <ToolLayout metadata={TOOL_METADATA} faqs={TOOL_FAQS} aboutParagraphs={TOOL_ABOUT} guide={TOOL_GUIDE}>
      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-4 items-start">
          <SignPicker
            label="First sign"
            value={state.signA}
            error={state.birthdayError.a}
            onSelect={(id) => setSign('a', id)}
            onBirthday={(m, d) => setFromBirthday('a', m, d)}
          />
          <Button variant="outline" size="icon-lg" onClick={swap} aria-label="Swap signs" className="mx-auto lg:mt-24">
            <ArrowLeftRight className="h-4 w-4" />
          </Button>
          <SignPicker
            label="Second sign"
            value={state.signB}
            error={state.birthdayError.b}
            onSelect={(id) => setSign('b', id)}
            onBirthday={(m, d) => setFromBirthday('b', m, d)}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-6">
          {/* Score + wheel */}
          <Card className="border border-border/80 bg-card shadow-xs">
            <CardContent className="p-6 flex flex-col items-center gap-4 text-center">
              <p className="text-sm font-semibold text-muted-foreground">
                {result.a.symbol} {result.a.name} × {result.b.symbol} {result.b.name}
              </p>
              <p className="text-6xl font-black tracking-tight text-foreground" aria-live="polite">
                {result.overall}%
              </p>
              <div>
                <p className="text-lg font-bold text-violet-600 dark:text-violet-400">{result.tier}</p>
                <p className="text-sm text-muted-foreground">{result.headline}</p>
              </div>
              <ZodiacWheel a={result.a} b={result.b} aspect={result.aspect} />
              <Button variant="outline" onClick={copyResult} className="gap-2">
                <Copy className="h-3.5 w-3.5" /> Copy result
              </Button>
            </CardContent>
          </Card>

          {/* Breakdown */}
          <div className="flex flex-col gap-6">
            <Card className="border border-border/80 bg-card shadow-xs">
              <CardContent className="p-6 flex flex-col gap-5">
                {DIMENSIONS.map(({ key, label, icon: Icon, color }) => (
                  <div key={key} className="flex flex-col gap-1.5">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <Icon className="h-4 w-4" /> {label}
                      </span>
                      <span className="text-foreground tabular-nums">{result.breakdown[key]}%</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-muted overflow-hidden">
                      <div className={cn('h-full rounded-full transition-all duration-500', color)} style={{ width: `${result.breakdown[key]}%` }} />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card className="border border-emerald-500/30 bg-emerald-500/5 shadow-xs">
                <CardContent className="p-5">
                  <h3 className="text-sm font-bold flex items-center gap-2 mb-3 text-emerald-700 dark:text-emerald-400">
                    <ThumbsUp className="h-4 w-4" /> Strengths
                  </h3>
                  <ul className="text-sm text-foreground/90 space-y-2 list-disc pl-4">
                    {result.strengths.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </CardContent>
              </Card>
              <Card className="border border-amber-500/30 bg-amber-500/5 shadow-xs">
                <CardContent className="p-5">
                  <h3 className="text-sm font-bold flex items-center gap-2 mb-3 text-amber-700 dark:text-amber-400">
                    <AlertTriangle className="h-4 w-4" /> Friction points
                  </h3>
                  <ul className="text-sm text-foreground/90 space-y-2 list-disc pl-4">
                    {result.challenges.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="flex gap-3 rounded-xl border border-violet-500/30 bg-violet-500/5 p-4 text-sm">
              <Lightbulb className="h-5 w-5 shrink-0 text-violet-500" />
              <p className="text-foreground/90"><span className="font-semibold">Tip: </span>{result.tip}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="border border-border/80 bg-card shadow-xs">
            <div className="px-5 py-4 border-b border-border/60">
              <h3 className="text-sm font-semibold flex items-center gap-2 text-foreground">
                <Sparkles className="h-4 w-4 text-violet-500" /> How we calculated this
              </h3>
            </div>
            <CardContent className="p-5 flex flex-col gap-4">
              {result.factors.map((f) => (
                <div key={f.label} className="flex flex-col gap-1">
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold text-foreground">{f.label}</span>
                    <span className="font-mono text-muted-foreground">{f.score}/100</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{f.explanation}</p>
                </div>
              ))}
              <p className="text-[11px] text-muted-foreground border-t border-border/60 pt-3">
                Love = 45% aspect + 35% element + 20% polarity. Friendship = 45% element + 30% aspect + 25% modality.
                Communication = 40% modality + 35% aspect + 25% element (+6 if an air sign is involved). Long-term = 35% element + 35% modality + 30% aspect.
                For entertainment — astrology is not a predictor of relationship success.
              </p>
            </CardContent>
          </Card>

          <Card className="border border-border/80 bg-card shadow-xs">
            <div className="px-5 py-4 border-b border-border/60 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-foreground">Rank all 12 matches for {rankSign.name}</h3>
              <div className="flex gap-1">
                <Button size="xs" variant={rankFor === 'a' ? 'default' : 'outline'} onClick={() => setRankFor('a')}>
                  {result.a.name}
                </Button>
                <Button size="xs" variant={rankFor === 'b' ? 'default' : 'outline'} onClick={() => setRankFor('b')}>
                  {result.b.name}
                </Button>
              </div>
            </div>
            <CardContent className="p-3">
              <MatchRanking
                sign={rankSign}
                ranking={ranking}
                highlightId={otherSign.id}
                onPick={(id) => setSign(rankFor === 'a' ? 'b' : 'a', id)}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </ToolLayout>
  );
}

export default ZodiacCompatibilityTool;
