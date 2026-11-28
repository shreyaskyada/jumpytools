'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { ImageStats, OutputFormat } from './types';
import { calculateResizedDimensions, resolveOutputType } from './engine';

export function useImageCompressor() {
  const [quality, setQuality] = useState<number>(0.8);
  const [outputFormat, setOutputFormat] = useState<OutputFormat>('original');
  const [width, setWidth] = useState<number>(0);
  const [height, setHeight] = useState<number>(0);
  const [lockAspectRatio, setLockAspectRatio] = useState<boolean>(true);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string>('');
  const [compressedUrl, setCompressedUrl] = useState<string>('');
  
  const [originalDimensions, setOriginalDimensions] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const [stats, setStats] = useState<ImageStats | null>(null);

  // Latest object URLs, kept in a ref so revoking them never depends on render timing.
  // Revoking from an effect keyed on the URLs would free the original image while it is
  // still needed for the next compression run.
  const urls = useRef({ original: '', compressed: '' });

  // Clean up object URLs on unmount only
  useEffect(() => {
    const current = urls.current;
    return () => {
      if (current.original) URL.revokeObjectURL(current.original);
      if (current.compressed) URL.revokeObjectURL(current.compressed);
    };
  }, []);

  const loadFile = useCallback((file: File): Promise<void> => {
    return new Promise(async (resolve, reject) => {
      setIsProcessing(true);
      let activeFile = file;

      if (file.name.toLowerCase().endsWith('.heic') || file.type === 'image/heic') {
        try {
          const heic2any = (await import('heic2any') as any).default;
          const result = await heic2any({ blob: file, toType: 'image/jpeg', quality: 0.9 });
          const blob = Array.isArray(result) ? result[0] : result;
          if (!blob) throw new Error('Converted blob is empty');
          activeFile = new File([blob], file.name.replace(/\.[^/.]+$/, '') + '.jpg', {
            type: 'image/jpeg',
            lastModified: Date.now(),
          });
        } catch (err: any) {
          setIsProcessing(false);
          reject(new Error('HEIC conversion failed: ' + (err.message || String(err))));
          return;
        }
      }

      const url = URL.createObjectURL(activeFile);
      const img = new Image();
      img.onload = () => {
        setOriginalFile(activeFile);
        if (urls.current.original) URL.revokeObjectURL(urls.current.original);
        urls.current.original = url;
        setOriginalUrl(url);
        setOriginalDimensions({ w: img.naturalWidth, h: img.naturalHeight });
        setWidth(img.naturalWidth);
        setHeight(img.naturalHeight);
        setIsProcessing(false);
        resolve();
      };
      img.onerror = () => {
        setIsProcessing(false);
        reject(new Error('Failed to load image file.'));
      };
      img.src = url;
    });
  }, []);

  const handleWidthChange = useCallback((newW: number) => {
    setWidth(newW);
    if (lockAspectRatio && originalDimensions.w > 0) {
      const resized = calculateResizedDimensions(
        originalDimensions.w,
        originalDimensions.h,
        newW,
        height,
        true,
        'width'
      );
      setHeight(resized.height);
    }
  }, [lockAspectRatio, originalDimensions, height]);

  const handleHeightChange = useCallback((newH: number) => {
    setHeight(newH);
    if (lockAspectRatio && originalDimensions.w > 0) {
      const resized = calculateResizedDimensions(
        originalDimensions.w,
        originalDimensions.h,
        width,
        newH,
        true,
        'height'
      );
      setWidth(resized.width);
    }
  }, [lockAspectRatio, originalDimensions, width]);

  const compressImage = useCallback((): Promise<void> => {
    return new Promise((resolve, reject) => {
      if (!originalFile || !originalUrl) {
        reject(new Error('No image loaded.'));
        return;
      }
      setIsProcessing(true);

      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = width || img.naturalWidth;
        canvas.height = height || img.naturalHeight;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          setIsProcessing(false);
          reject(new Error('Failed to create canvas context.'));
          return;
        }

        const outputType = resolveOutputType(originalFile.type, outputFormat);
        if (outputType === 'image/jpeg') {
          // JPEG has no alpha channel; flatten transparency onto white instead of black
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        // Compress
        canvas.toBlob(
          (blob) => {
            if (!blob) {
              setIsProcessing(false);
              reject(new Error('Compression failed.'));
              return;
            }
            if (urls.current.compressed) URL.revokeObjectURL(urls.current.compressed);
            const compUrl = URL.createObjectURL(blob);
            urls.current.compressed = compUrl;
            setCompressedUrl(compUrl);

            setStats({
              name: originalFile.name,
              originalSize: originalFile.size,
              compressedSize: blob.size,
              originalWidth: originalDimensions.w,
              originalHeight: originalDimensions.h,
              compressedWidth: canvas.width,
              compressedHeight: canvas.height,
              originalType: originalFile.type,
              mimeType: blob.type || outputType,
            });
            setIsProcessing(false);
            resolve();
          },
          outputType,
          quality
        );
      };
      img.onerror = () => {
        setIsProcessing(false);
        reject(new Error('Image failed to load for compression.'));
      };
      img.src = originalUrl;
    });
  }, [originalFile, originalUrl, width, height, quality, outputFormat, originalDimensions]);

  const handleClear = useCallback(() => {
    if (urls.current.original) URL.revokeObjectURL(urls.current.original);
    if (urls.current.compressed) URL.revokeObjectURL(urls.current.compressed);
    urls.current.original = '';
    urls.current.compressed = '';
    setOriginalFile(null);
    setOriginalUrl('');
    setCompressedUrl('');
    setOriginalDimensions({ w: 0, h: 0 });
    setWidth(0);
    setHeight(0);
    setStats(null);
    setIsProcessing(false);
  }, []);

  // Auto-run compression on configuration change
  useEffect(() => {
    if (originalUrl && originalFile && width > 0 && height > 0) {
      const timeout = setTimeout(() => {
        compressImage().catch(() => {});
      }, 150);
      return () => clearTimeout(timeout);
    }
  }, [originalUrl, originalFile, width, height, compressImage]);

  return {
    state: {
      quality,
      outputFormat,
      outputType: originalFile ? resolveOutputType(originalFile.type, outputFormat) : '',
      width,
      height,
      lockAspectRatio,
      isProcessing,
      originalUrl,
      compressedUrl,
      stats,
      hasImage: !!originalUrl,
    },
    setQuality,
    setOutputFormat,
    setWidth: handleWidthChange,
    setHeight: handleHeightChange,
    setLockAspectRatio,
    loadFile,
    compressImage,
    handleClear,
  };
}
export type UseImageCompressorReturn = ReturnType<typeof useImageCompressor>;
