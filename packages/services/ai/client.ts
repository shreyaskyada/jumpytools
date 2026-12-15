import { AiRequestOptions, AiTaskResponse } from './types';

export const AI_ENDPOINT = '/api/ai';

export class AiRequestError extends Error {
  /** HTTP status, or 0 when the request never reached the server. */
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'AiRequestError';
    this.status = status;
  }
}

/**
 * Runs a named AI task on the server and resolves with its output.
 * Rejects with AiRequestError on failure, or with the AbortError when `signal` aborts.
 */
export async function requestAiTask<TOutput, TInput = unknown>(
  task: string,
  input: TInput,
  { signal, endpoint = AI_ENDPOINT }: AiRequestOptions = {}
): Promise<TOutput> {
  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ task, input }),
      signal,
    });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new AiRequestError('Could not reach the AI service. Check your connection and try again.', 0);
  }

  const body = (await response.json().catch(() => null)) as AiTaskResponse<TOutput> | null;

  if (!response.ok || !body || !body.ok) {
    const message =
      body && !body.ok && body.error ? body.error : `The AI request failed (HTTP ${response.status}).`;
    throw new AiRequestError(message, response.status);
  }

  return body.output;
}
