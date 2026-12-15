'use client';

import React from 'react';
import {
  useRegexTester,
  TOOL_METADATA,
  TOOL_FAQS,
  TOOL_ABOUT,
  TOOL_GUIDE,
  REGEX_PRESETS,
  getRegexExplanation,
} from '@repo/engines/regex-tester';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { AiRegexGenerator } from './components/AiRegexGenerator';
import { AiRegexExplanation } from './components/AiRegexExplanation';
import {
  Trash2,
  Copy,
  Zap,
  AlertCircle,
  CheckCircle2,
  Info,
  Lightbulb,
} from 'lucide-react';

const FLAG_OPTIONS = [
  { flag: 'g', label: 'Global', description: 'Find all matches' },
  { flag: 'i', label: 'Case Insensitive', description: 'Ignore case' },
  { flag: 'm', label: 'Multiline', description: '^ and $ match line boundaries' },
  { flag: 's', label: 'DotAll', description: '. matches newlines' },
  { flag: 'u', label: 'Unicode', description: 'Full Unicode support' },
];

interface RegexTesterToolProps {
  /** Whether the server has AI configured; decided by the page at build time. */
  aiEnabled?: boolean;
}

export function RegexTesterTool({ aiEnabled = false }: RegexTesterToolProps) {
  const {
    state,
    setPattern,
    setTestString,
    toggleFlag,
    loadPreset,
    clear,
    aiDescription,
    setAiDescription,
    aiGenerate,
    aiExplain,
    aiSuggestionIsCurrent,
    aiExplanationIsCurrent,
    generateWithAi,
    explainWithAi,
  } = useRegexTester();

  const canExplainWithAi = state.pattern !== '' && state.result?.isValid !== false;

  const explanations = getRegexExplanation(state.pattern);

  const handleCopyMatches = async () => {
    if (!state.result || state.result.matchCount === 0) return;
    const text = state.result.matches
      .map((m, i) => `Match ${i + 1}: "${m.fullMatch}" (index ${m.index})`)
      .join('\n');
    try {
      await navigator.clipboard.writeText(text);
      toast.success('Copied all matches to clipboard!');
    } catch {
      toast.error('Failed to copy to clipboard.');
    }
  };

  const highlightedSegments = React.useMemo(() => {
    if (
      !state.result ||
      !state.result.isValid ||
      state.result.matchCount === 0 ||
      !state.testString
    ) {
      return null;
    }

    const segments: { text: string; isMatch: boolean; matchIndex: number }[] = [];
    let lastEnd = 0;

    const sortedMatches = [...state.result.matches].sort(
      (a, b) => a.index - b.index
    );

    for (let i = 0; i < sortedMatches.length; i++) {
      const match = sortedMatches[i]!;
      if (match.index > lastEnd) {
        segments.push({
          text: state.testString.slice(lastEnd, match.index),
          isMatch: false,
          matchIndex: -1,
        });
      }
      if (match.index >= lastEnd) {
        segments.push({
          text: match.fullMatch,
          isMatch: true,
          matchIndex: i,
        });
        lastEnd = match.endIndex;
      }
    }

    if (lastEnd < state.testString.length) {
      segments.push({
        text: state.testString.slice(lastEnd),
        isMatch: false,
        matchIndex: -1,
      });
    }

    return segments;
  }, [state.result, state.testString]);

  return (
    <ToolLayout
      metadata={TOOL_METADATA}
      faqs={TOOL_FAQS}
      aboutParagraphs={TOOL_ABOUT}
      guide={TOOL_GUIDE}
    >
      <div className="flex flex-col gap-6">
        {aiEnabled && (
          <AiRegexGenerator
            description={aiDescription}
            onDescriptionChange={setAiDescription}
            onGenerate={generateWithAi}
            generate={aiGenerate}
            suggestionIsCurrent={aiSuggestionIsCurrent}
          />
        )}

        {/* Pattern Input Section */}
        <div className="border border-border bg-card rounded-xl p-5 flex flex-col gap-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
            <div className="flex items-center gap-2">
              <Zap className="h-4.5 w-4.5 text-primary" />
              <h2 className="text-base font-bold text-foreground">
                Regular Expression
              </h2>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={clear}
              className="h-8 text-xs font-medium text-destructive hover:bg-destructive/5 cursor-pointer"
            >
              <Trash2 className="mr-1.5 h-3.5 w-3.5" />
              Clear All
            </Button>
          </div>

          {/* Pattern input with flags */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground font-mono text-lg select-none">
                /
              </span>
              <Input
                value={state.pattern}
                onChange={(e) => setPattern(e.target.value)}
                placeholder="Enter regex pattern..."
                className="flex-1 font-mono text-sm"
              />
              <span className="text-muted-foreground font-mono text-lg select-none">
                /
              </span>
              <span className="font-mono text-sm text-primary font-semibold min-w-[2ch]">
                {state.flags}
              </span>
            </div>

            {/* Flag toggles */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mr-1">
                Flags:
              </span>
              {FLAG_OPTIONS.map((opt) => (
                <button
                  key={opt.flag}
                  onClick={() => toggleFlag(opt.flag)}
                  title={opt.description}
                  className={`px-2.5 py-1 text-xs font-mono font-semibold rounded-md border transition-all cursor-pointer ${
                    state.flags.includes(opt.flag)
                      ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                      : 'bg-muted/60 text-muted-foreground border-border hover:text-foreground hover:border-foreground/30'
                  }`}
                >
                  {opt.flag}
                </button>
              ))}
            </div>
          </div>

          {/* Preset buttons */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mr-1">
              Presets:
            </span>
            {REGEX_PRESETS.map((preset) => (
              <Button
                key={preset.name}
                variant="outline"
                size="sm"
                onClick={() => loadPreset(preset.pattern, preset.flags)}
                className="h-7 text-[11px] font-medium cursor-pointer"
              >
                {preset.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Test String Section */}
        <div className="border border-border bg-card rounded-xl p-5 flex flex-col gap-3 shadow-sm">
          <div className="flex items-center justify-between">
            <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
              Test String
            </label>
            <span className="text-[10px] text-muted-foreground font-mono">
              {state.testString.length.toLocaleString()} chars
            </span>
          </div>
          <Textarea
            value={state.testString}
            onChange={(e) => setTestString(e.target.value)}
            placeholder="Enter or paste your test string here..."
            className="min-h-[140px] font-mono text-sm resize-y"
          />

          {/* Highlighted matches preview */}
          {highlightedSegments && highlightedSegments.length > 0 && (
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                Match Highlighting
              </label>
              <div className="p-3 rounded-lg border border-border bg-muted/30 font-mono text-sm whitespace-pre-wrap break-all leading-relaxed">
                {highlightedSegments.map((seg, i) =>
                  seg.isMatch ? (
                    <mark
                      key={i}
                      className="bg-primary/20 text-primary font-semibold rounded-sm px-0.5 border-b-2 border-primary/50"
                      title={`Match ${seg.matchIndex + 1}`}
                    >
                      {seg.text}
                    </mark>
                  ) : (
                    <span key={i}>{seg.text}</span>
                  )
                )}
              </div>
            </div>
          )}
        </div>

        {/* Error display */}
        {state.result && !state.result.isValid && state.result.error && (
          <div className="flex items-start gap-3 p-3.5 rounded-xl border border-destructive/30 bg-destructive/5 text-destructive text-xs">
            <AlertCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" />
            <div className="flex-1">
              <span className="font-bold">Invalid Pattern: </span>
              <span className="font-mono">{state.result.error}</span>
            </div>
          </div>
        )}

        {/* Results Section */}
        {state.result && state.result.isValid && (
          <div className="flex flex-col gap-4">
            {/* Stats bar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  <span className="text-sm font-bold text-foreground">
                    Results
                  </span>
                </div>
                <Badge
                  variant={
                    state.result.matchCount > 0 ? 'default' : 'secondary'
                  }
                  className="text-[11px] font-mono px-2 py-0"
                >
                  {state.result.matchCount}{' '}
                  {state.result.matchCount === 1 ? 'match' : 'matches'}
                </Badge>
                <Badge
                  variant="outline"
                  className="text-[11px] font-mono px-2 py-0 text-muted-foreground"
                >
                  {state.result.executionTimeMs}ms
                </Badge>
              </div>
              {state.result.matchCount > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleCopyMatches}
                  className="h-7 text-[11px] cursor-pointer"
                >
                  <Copy className="mr-1.5 h-3 w-3" />
                  Copy Matches
                </Button>
              )}
            </div>

            {/* No matches message */}
            {state.result.matchCount === 0 && state.testString && (
              <div className="flex items-center gap-3 p-4 rounded-xl border border-border bg-muted/30 text-muted-foreground text-sm">
                <Info className="h-4.5 w-4.5 shrink-0" />
                No matches found. Try adjusting your pattern or flags.
              </div>
            )}

            {/* Match cards */}
            {state.result.matchCount > 0 && (
              <div className="grid grid-cols-1 gap-3">
                {state.result.matches.slice(0, 100).map((match, idx) => (
                  <Card key={idx} className="shadow-sm">
                    <CardContent className="p-4 flex flex-col gap-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Badge
                            variant="secondary"
                            className="text-[10px] font-mono px-1.5 py-0"
                          >
                            #{idx + 1}
                          </Badge>
                          <span className="font-mono text-sm font-semibold text-foreground break-all">
                            &quot;{match.fullMatch}&quot;
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-muted-foreground">
                          index {match.index}&ndash;{match.endIndex}
                        </span>
                      </div>
                      {match.groups.length > 0 && (
                        <div className="flex flex-col gap-1.5 pt-1 border-t border-border/50">
                          <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                            Capture Groups
                          </span>
                          {match.groups.map((group, gIdx) => (
                            <div
                              key={gIdx}
                              className="flex items-center gap-2 text-xs"
                            >
                              <Badge
                                variant="outline"
                                className="text-[10px] font-mono px-1.5 py-0 shrink-0"
                              >
                                {group.name ? group.name : `Group ${gIdx + 1}`}
                              </Badge>
                              <span className="font-mono text-foreground break-all">
                                &quot;{group.value}&quot;
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
                {state.result.matchCount > 100 && (
                  <div className="text-center text-xs text-muted-foreground py-2">
                    Showing first 100 of {state.result.matchCount} matches.
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Pattern Explanation Section */}
        {explanations.length > 0 && (
          <div className="border border-border bg-card rounded-xl p-5 flex flex-col gap-3 shadow-sm">
            <div className="flex items-center gap-2">
              <Lightbulb className="h-4.5 w-4.5 text-amber-500" />
              <h3 className="text-sm font-bold text-foreground">
                Pattern Explanation
              </h3>
            </div>
            <div className="flex flex-col gap-1.5">
              {explanations.map((explanation, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2 text-xs text-muted-foreground"
                >
                  <span className="text-primary font-mono font-semibold shrink-0">
                    {explanation.split(' — ')[0]}
                  </span>
                  <span>{explanation.split(' — ')[1]}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {aiEnabled && state.pattern && (
          <AiRegexExplanation
            explain={aiExplain}
            isCurrent={aiExplanationIsCurrent}
            canExplain={canExplainWithAi}
            onExplain={explainWithAi}
          />
        )}

        {/* Privacy banner */}
        <div className="flex items-center gap-3 p-3.5 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-emerald-800 dark:text-emerald-300 text-xs">
          <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
          <div className="flex-1">
            <span className="font-bold">Client-Side Privacy: </span>
            {aiEnabled
              ? 'All regex testing runs entirely in your browser, and test strings never leave your device. The optional AI features send only the description or pattern you typed.'
              : 'All regex testing runs entirely in your browser. No patterns or test strings are ever sent to a server.'}
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}
