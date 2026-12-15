'use client';

import { AlertCircle, Loader2, Sparkles, Wand2 } from 'lucide-react';
import { REGEX_AI_MAX_DESCRIPTION_LENGTH, type RegexAiGenerateState } from '@repo/engines/regex-tester';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

interface AiRegexGeneratorProps {
  description: string;
  onDescriptionChange: (value: string) => void;
  onGenerate: () => void;
  generate: RegexAiGenerateState;
  /** True while the generated pattern is still the one in the tester. */
  suggestionIsCurrent: boolean;
}

export function AiRegexGenerator({
  description,
  onDescriptionChange,
  onGenerate,
  generate,
  suggestionIsCurrent,
}: AiRegexGeneratorProps) {
  const isLoading = generate.status === 'loading';

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onGenerate();
      }}
      className="border border-primary/25 bg-primary/[0.03] rounded-xl p-5 flex flex-col gap-3 shadow-sm"
    >
      <div className="flex items-center gap-2">
        <Sparkles className="h-4.5 w-4.5 text-primary" />
        <h2 className="text-base font-bold text-foreground">Generate a Regex with AI</h2>
        <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
          Beta
        </Badge>
      </div>
      <p className="text-xs text-muted-foreground">
        Describe the text you want to match in plain English. The AI writes the pattern, sets the
        flags, and adds sample text so you can check the matches below.
      </p>

      <div className="flex flex-col sm:flex-row gap-2">
        <Input
          value={description}
          onChange={(event) => onDescriptionChange(event.target.value)}
          placeholder='e.g. "US ZIP codes with an optional 4-digit extension"'
          maxLength={REGEX_AI_MAX_DESCRIPTION_LENGTH}
          disabled={isLoading}
          aria-label="Describe the text you want to match"
          className="flex-1 text-sm"
        />
        <Button type="submit" disabled={isLoading || !description.trim()} className="sm:w-32">
          {isLoading ? (
            <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />
          ) : (
            <Wand2 className="mr-1.5 h-4 w-4" />
          )}
          {isLoading ? 'Generating…' : 'Generate'}
        </Button>
      </div>

      {generate.status === 'error' && generate.error && (
        <p role="alert" className="flex items-start gap-1.5 text-xs text-destructive">
          <AlertCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
          {generate.error}
        </p>
      )}

      {suggestionIsCurrent && generate.suggestion?.explanation && (
        <p className="text-xs text-foreground/80 border-l-2 border-primary/40 pl-2.5">
          {generate.suggestion.explanation}
        </p>
      )}

      <p className="text-[11px] text-muted-foreground">
        Only your description is sent to Anthropic&apos;s Claude to write the pattern; your test
        strings stay in your browser. AI can make mistakes, so check the highlighted matches.
      </p>
    </form>
  );
}
