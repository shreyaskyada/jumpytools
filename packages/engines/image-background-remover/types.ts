export interface BackgroundRemovalStats {
  name: string;
  originalSize: number;
  processedSize: number;
  originalWidth: number;
  originalHeight: number;
  processingTimeMs: number;
}

export type BackgroundRemovalPhase = 'idle' | 'downloading' | 'processing';

export interface ImageBackgroundRemoverState {
  isProcessing: boolean;
  phase: BackgroundRemovalPhase;
  progress: number;
  originalUrl: string;
  processedUrl: string;
  stats: BackgroundRemovalStats | null;
  error: string | null;
}
