// The only AI tasks /api/ai will run. Clients send a task id and input; the prompt,
// output schema and token budget are fixed here, so the endpoint can't be used as
// a general-purpose model proxy. Each tool's engine owns its prompts and parsing.

import {
  REGEX_AI_TASKS,
  REGEX_GENERATE_SYSTEM_PROMPT,
  REGEX_GENERATE_OUTPUT_SCHEMA,
  REGEX_EXPLAIN_SYSTEM_PROMPT,
  REGEX_EXPLAIN_OUTPUT_SCHEMA,
  validateRegexGenerateInput,
  validateRegexExplainInput,
  buildRegexGeneratePrompt,
  buildRegexExplainPrompt,
  parseRegexSuggestion,
  parseRegexExplanation,
  type RegexGenerateInput,
  type RegexExplainInput,
} from '@repo/engines/regex-tester';

export interface AiTaskDefinition {
  system: string;
  outputSchema: Record<string, unknown>;
  maxTokens: number;
  effort: 'low' | 'medium' | 'high';
  /** Returns an error message for unusable input, or null. */
  validateInput: (input: unknown) => string | null;
  /** Builds the user message. Only called after validateInput returned null. */
  buildPrompt: (input: unknown) => string;
  /** Validates the model's JSON output; throws an Error with a user-facing message. */
  parseOutput: (raw: unknown) => unknown;
}

const AI_TASKS: Record<string, AiTaskDefinition> = {
  [REGEX_AI_TASKS.generate]: {
    system: REGEX_GENERATE_SYSTEM_PROMPT,
    outputSchema: REGEX_GENERATE_OUTPUT_SCHEMA,
    maxTokens: 8000,
    effort: 'medium',
    validateInput: validateRegexGenerateInput,
    buildPrompt: (input) => buildRegexGeneratePrompt(input as RegexGenerateInput),
    parseOutput: parseRegexSuggestion,
  },
  [REGEX_AI_TASKS.explain]: {
    system: REGEX_EXPLAIN_SYSTEM_PROMPT,
    outputSchema: REGEX_EXPLAIN_OUTPUT_SCHEMA,
    maxTokens: 8000,
    effort: 'low',
    validateInput: validateRegexExplainInput,
    buildPrompt: (input) => buildRegexExplainPrompt(input as RegexExplainInput),
    parseOutput: parseRegexExplanation,
  },
};

export function getAiTask(id: unknown): AiTaskDefinition | null {
  return typeof id === 'string' && Object.hasOwn(AI_TASKS, id) ? (AI_TASKS[id] ?? null) : null;
}
