import Anthropic from '@anthropic-ai/sdk';
import { AI_MODEL } from './config';
import type { AiTaskDefinition } from './tasks';

// Models that accept server-side refusal fallbacks (fallbacks: "default").
const MODELS_WITH_SERVER_FALLBACKS = new Set([
  'claude-opus-5-5',
  'claude-opus-5',
  'claude-sonnet-5-5',
  'claude-fable-5-2',
  'claude-fable-5-1',
]);

/** A failure with a message that is safe to show the visitor. */
export class AiTaskError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'AiTaskError';
    this.status = status;
  }
}

let client: Anthropic | null = null;

function getClient(): Anthropic {
  // Reads ANTHROPIC_API_KEY from the environment.
  client ??= new Anthropic({ timeout: 45_000, maxRetries: 1 });
  return client;
}

/** Runs one structured-output task on Claude and returns the parsed, validated result. */
export async function runAiTask(task: AiTaskDefinition, input: unknown): Promise<unknown> {
  const fallbackParams = MODELS_WITH_SERVER_FALLBACKS.has(AI_MODEL)
    ? { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' as const }
    : {};

  const response = await getClient().beta.messages.create({
    model: AI_MODEL,
    max_tokens: task.maxTokens,
    system: task.system,
    messages: [{ role: 'user', content: task.buildPrompt(input) }],
    output_config: {
      effort: task.effort,
      format: { type: 'json_schema', schema: task.outputSchema },
    },
    ...fallbackParams,
  });

  if (response.stop_reason === 'refusal') {
    throw new AiTaskError('The AI declined this request. Try rephrasing it.', 422);
  }
  if (response.stop_reason === 'max_tokens') {
    throw new AiTaskError('The AI answer was cut off. Try a shorter or simpler request.', 502);
  }

  const text = response.content
    .filter((block): block is Anthropic.Beta.BetaTextBlock => block.type === 'text')
    .map((block) => block.text)
    .join('');

  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new AiTaskError('The AI returned an unreadable answer. Please try again.', 502);
  }

  try {
    return task.parseOutput(raw);
  } catch (error) {
    throw new AiTaskError(error instanceof Error ? error.message : 'The AI answer was not usable.', 502);
  }
}
