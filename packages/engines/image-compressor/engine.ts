import type { OutputFormat } from './types';

export function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

export function calculateResizedDimensions(
  originalW: number,
  originalH: number,
  targetW: number,
  targetH: number,
  lockRatio: boolean,
  changedDimension: 'width' | 'height'
): { width: number; height: number } {
  if (!lockRatio) {
    return { width: targetW, height: targetH };
  }

  const ratio = originalW / originalH;
  if (changedDimension === 'width') {
    return {
      width: targetW,
      height: Math.round(targetW / ratio),
    };
  } else {
    return {
      width: Math.round(targetH * ratio),
      height: targetH,
    };
  }
}

const LOSSY_TYPES = ['image/jpeg', 'image/webp'];
const CANVAS_ENCODABLE = ['image/jpeg', 'image/webp', 'image/png'];

// Canvas can only encode JPEG, WebP and PNG; anything else (GIF, BMP, HEIC) falls back to PNG.
export function resolveOutputType(sourceType: string, format: OutputFormat): string {
  if (format !== 'original') return format;
  return CANVAS_ENCODABLE.includes(sourceType) ? sourceType : 'image/png';
}

// Only lossy encoders honour the quality setting; PNG output is always lossless.
export function isLossyType(mimeType: string): boolean {
  return LOSSY_TYPES.includes(mimeType);
}

// Signed size change, e.g. "-94.6%" for a smaller file or "+12.0%" for a larger one.
export function formatSizeChange(originalSize: number, newSize: number): string {
  if (originalSize <= 0) return '0%';
  const change = ((newSize - originalSize) / originalSize) * 100;
  return `${change > 0 ? '+' : ''}${change.toFixed(1)}%`;
}

export function replaceExtension(fileName: string, mimeType: string): string {
  const ext = mimeType === 'image/jpeg' ? 'jpg' : mimeType.split('/')[1] || 'png';
  return `${fileName.replace(/\.[^/.]+$/, '')}.${ext}`;
}
