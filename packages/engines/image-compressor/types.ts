export type OutputFormat = 'original' | 'image/jpeg' | 'image/webp' | 'image/png';

export interface ImageStats {
  name: string;
  originalSize: number;
  compressedSize: number;
  originalWidth: number;
  originalHeight: number;
  compressedWidth: number;
  compressedHeight: number;
  originalType: string;
  mimeType: string;
}

export interface ImageCompressorState {
  quality: number;
  outputFormat: OutputFormat;
  width: number;
  height: number;
  lockAspectRatio: boolean;
  isProcessing: boolean;
  originalUrl: string;
  compressedUrl: string;
  stats: ImageStats | null;
}
