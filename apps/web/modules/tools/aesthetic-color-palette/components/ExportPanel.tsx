import { Copy } from 'lucide-react';
import { EXPORT_FORMATS, type ExportFormat } from '@repo/engines/aesthetic-color-palette';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function ExportPanel({ format, code, onFormat, onCopy }: {
  format: ExportFormat;
  code: string;
  onFormat: (f: ExportFormat) => void;
  onCopy: () => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1">
          {EXPORT_FORMATS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => onFormat(f.id)}
              className={cn(
                'text-xs rounded-md px-2.5 py-1 border cursor-pointer',
                format === f.id ? 'border-foreground bg-foreground text-background font-semibold' : 'border-border text-muted-foreground hover:bg-muted'
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
        <Button size="sm" variant="outline" onClick={onCopy} className="gap-1.5">
          <Copy className="h-3.5 w-3.5" /> Copy
        </Button>
      </div>
      <pre className="text-xs font-mono bg-muted/50 border border-border/60 rounded-lg p-3 overflow-x-auto whitespace-pre">{code}</pre>
    </div>
  );
}
