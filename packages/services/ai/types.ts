/** Body the client sends to the AI endpoint. The server owns every prompt; clients only pick a task. */
export interface AiTaskRequest<TInput = unknown> {
  task: string;
  input: TInput;
}

/** Envelope the AI endpoint returns. */
export type AiTaskResponse<TOutput = unknown> =
  | { ok: true; output: TOutput }
  | { ok: false; error: string };

export interface AiRequestOptions {
  signal?: AbortSignal;
  /** Override for platforms that need an absolute URL (e.g. React Native). */
  endpoint?: string;
}
