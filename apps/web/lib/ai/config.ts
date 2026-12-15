// Server-side AI configuration. Never import this from a client component.

/** Claude model for every AI task. Override with AI_MODEL (e.g. "claude-haiku-5-5" to cut cost). */
export const AI_MODEL = process.env.AI_MODEL?.trim() || 'claude-opus-5-5';

/**
 * AI features are on when an Anthropic API key is configured, unless AI_FEATURES=off.
 * Tool pages read this at build time to decide whether to render AI controls, and
 * the /api/ai route reads it on every request, so AI_FEATURES=off also works as a
 * runtime kill switch.
 */
export function isAiEnabled(): boolean {
  return Boolean(process.env.ANTHROPIC_API_KEY) && process.env.AI_FEATURES !== 'off';
}

/** Per-visitor and per-server-instance request budgets for /api/ai. */
export const AI_RATE_LIMITS = {
  perClient: { limit: 15, windowMs: 10 * 60_000 },
  global: { limit: 300, windowMs: 10 * 60_000 },
} as const;
