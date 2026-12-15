'use client';

import React from 'react';
import {
  useImageBackgroundRemover,
  TOOL_METADATA,
  TOOL_FAQS,
  TOOL_ABOUT,
  TOOL_GUIDE,
  formatBytes,
  isValidImageType,
  isValidFileSize,
  MAX_FILE_SIZE,
} from '@repo/engines/image-background-remover';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Upload, Download, Trash2, Image as ImageIcon, Sparkles, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { ToolLayout } from '@/components/layout/ToolLayout';

export function ImageBackgroundRemoverTool() {
  const {
    state,
    processImage,
    handleClear,
    generateDownloadFilename,
  } = useImageBackgroundRemover();

  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = React.useState(false);

  const handleFile = (file: File) => {
    if (!isValidImageType(file.type)) {
      toast.error('Unsupported file type. Please upload a JPEG, PNG, WebP, GIF, or BMP image.');
      return;
    }
    if (!isValidFileSize(file.size)) {
      toast.error(`File too large. Maximum size is ${formatBytes(MAX_FILE_SIZE)}.`);
      return;
    }
    toast.promise(processImage(file), {
      loading: 'Removing background...',
      success: 'Background removed successfully!',
      error: 'Background removal failed.',
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleDownload = () => {
    if (!state.processedUrl || !state.stats) return;
    const link = document.createElement('a');
    link.href = state.processedUrl;
    link.download = generateDownloadFilename(state.stats.name);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Transparent PNG saved!');
  };

  const hasResult = !!state.processedUrl && !!state.stats;

  return (
    <ToolLayout
      metadata={TOOL_METADATA}
      faqs={TOOL_FAQS}
      aboutParagraphs={TOOL_ABOUT}
      guide={TOOL_GUIDE}
    >
      <div className="flex flex-col gap-6">
        {!state.originalUrl && !state.isProcessing ? (
          /* Dropzone */
          <div
            onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
            onDragLeave={() => setIsDragOver(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-12 text-center flex flex-col items-center justify-center gap-4 cursor-pointer transition-all min-h-[300px] relative ${
              isDragOver
                ? 'border-primary bg-primary/5 scale-[0.99]'
                : 'border-border hover:border-primary/50 bg-card hover:bg-muted/10'
            }`}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/jpeg,image/png,image/webp,image/gif,image/bmp"
              className="hidden"
            />
            <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <Upload className="h-7 w-7" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-foreground">Upload an Image to Remove Background</h3>
              <p className="text-xs text-muted-foreground mt-1 max-w-sm mx-auto">
                Supports JPEG, PNG, WebP, GIF, BMP. Drag & drop or click to browse. Max 20MB.
              </p>
            </div>
          </div>
        ) : (
          /* Active Workspace */
          <div className="flex flex-col gap-4">
            {/* Processing State */}
            {state.isProcessing && !hasResult && (
              <Card className="border border-border/80 bg-card shadow-xs overflow-hidden">
                <div className="p-8 flex flex-col items-center justify-center gap-4 min-h-[300px]">
                  <Loader2 className="h-10 w-10 text-primary animate-spin" />
                  <div className="text-center">
                    <h4 className="text-sm font-semibold text-foreground">
                      {state.phase === 'downloading' ? 'Downloading AI Model...' : 'Removing Background...'}
                    </h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      {state.phase === 'downloading'
                        ? 'One-time download, cached for next time. Your image stays on your device.'
                        : 'The AI model is processing your image on your device. This may take 10-30 seconds.'}
                    </p>
                  </div>
                  <div className="w-full max-w-xs">
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-300"
                        style={{ width: `${state.progress}%` }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground text-center mt-1.5 font-mono">
                      {state.progress}%
                    </p>
                  </div>
                </div>
              </Card>
            )}

            {/* Error State */}
            {state.error && (
              <Card className="border border-destructive/50 bg-destructive/5 shadow-xs overflow-hidden">
                <div className="p-6 text-center">
                  <p className="text-sm text-destructive font-medium">{state.error}</p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleClear}
                    className="mt-3 cursor-pointer text-xs"
                  >
                    Try Again
                  </Button>
                </div>
              </Card>
            )}

            {/* Result State: Side-by-side */}
            {hasResult && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Original View */}
                <Card className="border border-border/80 bg-card shadow-xs overflow-hidden flex flex-col">
                  <div className="p-3 border-b border-border/60 bg-muted/20 flex justify-between items-center">
                    <h4 className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                      <ImageIcon className="h-3.5 w-3.5" />
                      Original
                    </h4>
                    {state.stats && (
                      <Badge variant="secondary" className="font-mono text-[10px] font-bold">
                        {formatBytes(state.stats.originalSize)}
                      </Badge>
                    )}
                  </div>
                  <div className="p-4 flex-grow flex items-center justify-center min-h-[260px] max-h-[360px] bg-muted/10">
                    <img
                      src={state.originalUrl}
                      alt="Original"
                      className="max-h-[300px] w-auto max-w-full object-contain rounded-sm shadow-xs select-none"
                    />
                  </div>
                  <div className="p-3 bg-card border-t border-border/40 text-center text-xs text-muted-foreground font-mono">
                    {state.stats!.originalWidth} x {state.stats!.originalHeight} px
                  </div>
                </Card>

                {/* Background Removed View */}
                <Card className="border border-border/80 bg-card shadow-xs overflow-hidden flex flex-col">
                  <div className="p-3 border-b border-border/60 bg-muted/20 flex justify-between items-center">
                    <h4 className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-primary" />
                      Background Removed
                    </h4>
                    {state.stats && (
                      <Badge variant="secondary" className="font-mono text-[10px] font-bold">
                        {formatBytes(state.stats.processedSize)}
                      </Badge>
                    )}
                  </div>
                  <div
                    className="p-4 flex-grow flex items-center justify-center min-h-[260px] max-h-[360px]"
                    style={{
                      backgroundImage:
                        'linear-gradient(45deg, #e0e0e0 25%, transparent 25%), linear-gradient(-45deg, #e0e0e0 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #e0e0e0 75%), linear-gradient(-45deg, transparent 75%, #e0e0e0 75%)',
                      backgroundSize: '20px 20px',
                      backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0',
                    }}
                  >
                    <img
                      src={state.processedUrl}
                      alt="Background removed"
                      className="max-h-[300px] w-auto max-w-full object-contain rounded-sm shadow-xs select-none"
                    />
                  </div>
                  <div className="p-3 bg-card border-t border-border/40 flex items-center justify-center gap-2">
                    <span className="text-xs text-muted-foreground font-mono">
                      {state.stats!.originalWidth} x {state.stats!.originalHeight} px
                    </span>
                    <Badge variant="outline" className="font-mono text-[10px]">
                      {(state.stats!.processingTimeMs / 1000).toFixed(1)}s
                    </Badge>
                  </div>
                </Card>
              </div>
            )}

            {/* Action Toolbar */}
            {(hasResult || state.error) && (
              <div className="flex justify-between items-center gap-3">
                <div className="flex items-center gap-2">
                  {/* Upload New Input */}
                  <div className="relative">
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif,image/bmp"
                      onChange={(e) => {
                        if (e.target.files?.[0]) {
                          handleFile(e.target.files[0]);
                        }
                      }}
                      className="absolute inset-0 opacity-0 cursor-pointer z-10"
                      title=""
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      className="cursor-pointer text-xs gap-1.5 h-9 font-medium pointer-events-none"
                    >
                      <Upload className="h-3.5 w-3.5" />
                      Upload New Image
                    </Button>
                  </div>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleClear}
                    title="Clear workspace"
                    className="h-9 w-9 text-muted-foreground hover:text-destructive hover:bg-destructive/5 cursor-pointer animate-none"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>

                <Button
                  variant="default"
                  size="sm"
                  onClick={handleDownload}
                  disabled={!state.processedUrl || state.isProcessing}
                  className="font-medium cursor-pointer text-xs gap-1.5 h-9"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download PNG
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </ToolLayout>
  );
}

export default ImageBackgroundRemoverTool;
