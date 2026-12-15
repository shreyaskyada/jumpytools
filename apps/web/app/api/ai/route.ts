import Anthropic from '@anthropic-ai/sdk';
import { NextResponse } from 'next/server';
import type { AiTaskResponse } from '@repo/services/ai';
import { SITE_URL } from '@/config/site';
import { AI_RATE_LIMITS, isAiEnabled } from '@/lib/ai/config';
import { checkRateLimit } from '@/lib/ai/rate-limit';
import { getAiTask } from '@/lib/ai/tasks';
import { AiTaskError, runAiTask } from '@/lib/ai/claude';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const MAX_BODY_CHARS = 8_000;

function fail(error: string, status: number, headers?: HeadersInit) {
  return NextResponse.json<AiTaskResponse>({ ok: false, error }, { status, headers });
}

function hostOf(url: string): string | null {
  try {
    return new URL(url).host;
  } catch {
    return null;
  }
}

// Browsers always send Origin on cross-site POSTs; reject those so other sites
// can't spend this site's AI budget from their visitors' browsers.
function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return true;
  const originHost = hostOf(origin);
  return (
    originHost !== null &&
    [request.headers.get('x-forwarded-host'), request.headers.get('host'), hostOf(SITE_URL)].includes(originHost)
  );
}

function clientKey(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  return forwarded || request.headers.get('x-real-ip') || 'unknown';
}

export async function POST(request: Request) {
  if (!isAiEnabled()) return fail('AI features are not enabled on this site.', 503);
  if (!isAllowedOrigin(request)) return fail('Cross-origin requests are not allowed.', 403);

  const bodyText = await request.text();
  if (bodyText.length > MAX_BODY_CHARS) return fail('The request is too large.', 413);

  let body: unknown;
  try {
    body = JSON.parse(bodyText);
  } catch {
    return fail('The request body must be JSON.', 400);
  }

  const { task: taskId, input } = (typeof body === 'object' && body !== null ? body : {}) as {
    task?: unknown;
    input?: unknown;
  };
  const task = getAiTask(taskId);
  if (!task) return fail('Unknown AI task.', 400);

  const inputError = task.validateInput(input);
  if (inputError) return fail(inputError, 400);

  // Only requests that will reach the model count against the budgets.
  const { perClient, global } = AI_RATE_LIMITS;
  for (const [key, { limit, windowMs }] of [
    [`client:${clientKey(request)}`, perClient],
    ['global', global],
  ] as const) {
    const result = checkRateLimit(key, limit, windowMs);
    if (!result.allowed) {
      const minutes = Math.ceil(result.retryAfterSeconds / 60);
      return fail(
        `Too many AI requests. Please try again in ${minutes} minute${minutes === 1 ? '' : 's'}.`,
        429,
        { 'Retry-After': String(result.retryAfterSeconds) }
      );
    }
  }

  try {
    const output = await runAiTask(task, input);
    return NextResponse.json<AiTaskResponse>({ ok: true, output });
  } catch (error) {
    if (error instanceof AiTaskError) return fail(error.message, error.status);
    if (error instanceof Anthropic.RateLimitError) {
      return fail('The AI service is busy right now. Please try again in a minute.', 503);
    }
    if (error instanceof Anthropic.AuthenticationError || error instanceof Anthropic.PermissionDeniedError) {
      console.error('[api/ai] Anthropic rejected the configured credentials.');
      return fail('AI features are temporarily unavailable.', 503);
    }
    if (error instanceof Anthropic.APIConnectionError) {
      console.error(`[api/ai] Could not reach Anthropic: ${error.message}`);
      return fail('The AI took too long to respond. Please try again.', 504);
    }
    if (error instanceof Anthropic.APIError) {
      console.error(`[api/ai] Anthropic API error ${error.status}: ${error.message}`);
      return fail('The AI service returned an error. Please try again.', 502);
    }
    console.error('[api/ai] Unexpected error:', error);
    return fail('Something went wrong. Please try again.', 500);
  }
}
