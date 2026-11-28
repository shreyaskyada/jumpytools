'use client';

import { useState, useCallback, useEffect } from 'react';
import { ImageBackgroundRemoverState, BackgroundRemovalStats } from './types';
import { generateDownloadFilename } from './engine';

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not read this image.'));
    img.src = src;
  });
}

function drawToCanvas(img: HTMLImageElement, width: number, height: number): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas is not supported in this browser.');
  ctx.drawImage(img, 0, 0, width, height);
  return canvas;
}

function canvasToPngBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      blob => (blob ? resolve(blob) : reject(new Error('Failed to encode image.'))),
      'image/png'
    );
  });
}

export function useImageBackgroundRemover() {
  const [state, setState] = useState<ImageBackgroundRemoverState>({
    isProcessing: false,
    phase: 'idle',
    progress: 0,
    originalUrl: '',
    processedUrl: '',
    stats: null,
    error: null,
  });

  // Cleanup URLs on unmount
  useEffect(() => {
    return () => {
      if (state.originalUrl) URL.revokeObjectURL(state.originalUrl);
      if (state.processedUrl) URL.revokeObjectURL(state.processedUrl);
    };
  }, []);

  const processImage = useCallback(async (file: File) => {
    // Revoke old URLs
    setState(prev => {
      if (prev.originalUrl) URL.revokeObjectURL(prev.originalUrl);
      if (prev.processedUrl) URL.revokeObjectURL(prev.processedUrl);
      return prev;
    });

    const originalUrl = URL.createObjectURL(file);

    setState({
      isProcessing: true,
      phase: 'processing',
      progress: 0,
      originalUrl,
      processedUrl: '',
      stats: null,
      error: null,
    });

    try {
      const startTime = performance.now();

      // Decode via <img> so EXIF orientation is applied the same way the preview shows it,
      // and GIF/BMP are converted to PNG (the library only decodes PNG/JPEG/WebP)
      const original = await loadImage(originalUrl);
      const width = original.naturalWidth;
      const height = original.naturalHeight;
      const input = await canvasToPngBlob(drawToCanvas(original, width, height));

      // Dynamically import the background removal library
      const { removeBackground } = await import('@imgly/background-removal');

      let blob = await removeBackground(input, {
        progress: (key: string, current: number, total: number) => {
          // Keys are "fetch:<asset>" while downloading the model, then "compute:<step>"
          const phase = key.startsWith('fetch:') ? 'downloading' : 'processing';
          const pct = total > 0 ? Math.round((current / total) * 100) : 0;
          setState(prev => ({ ...prev, phase, progress: pct }));
        },
      });

      // Guarantee the output matches the original dimensions exactly
      const processedSrc = URL.createObjectURL(blob);
      try {
        const processed = await loadImage(processedSrc);
        if (processed.naturalWidth !== width || processed.naturalHeight !== height) {
          blob = await canvasToPngBlob(drawToCanvas(processed, width, height));
        }
      } finally {
        URL.revokeObjectURL(processedSrc);
      }

      const endTime = performance.now();
      const processedUrl = URL.createObjectURL(blob);

      setState(prev => ({
        ...prev,
        isProcessing: false,
        phase: 'idle',
        progress: 100,
        processedUrl,
        stats: {
          name: file.name,
          originalSize: file.size,
          processedSize: blob.size,
          originalWidth: width,
          originalHeight: height,
          processingTimeMs: Math.round(endTime - startTime),
        },
      }));
    } catch (err: any) {
      setState(prev => ({
        ...prev,
        isProcessing: false,
        phase: 'idle',
        progress: 0,
        error: err.message || 'Background removal failed.',
      }));
      throw err;
    }
  }, []);

  const handleClear = useCallback(() => {
    setState(prev => {
      if (prev.originalUrl) URL.revokeObjectURL(prev.originalUrl);
      if (prev.processedUrl) URL.revokeObjectURL(prev.processedUrl);
      return {
        isProcessing: false,
        phase: 'idle',
        progress: 0,
        originalUrl: '',
        processedUrl: '',
        stats: null,
        error: null,
      };
    });
  }, []);

  return {
    state,
    processImage,
    handleClear,
    generateDownloadFilename,
  };
}

export type UseImageBackgroundRemoverReturn = ReturnType<typeof useImageBackgroundRemover>;
