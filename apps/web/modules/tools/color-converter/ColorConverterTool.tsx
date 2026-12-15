'use client';

import {
  useColorConverter,
  TOOL_METADATA,
  TOOL_FAQS,
  TOOL_ABOUT,
  TOOL_GUIDE,
  type ColorFormat,
} from '@repo/engines/color-converter';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Copy, CheckCircle2 } from 'lucide-react';
import { HexColorPicker } from 'react-colorful';
import { toast } from 'sonner';
import { ToolLayout } from '@/components/layout/ToolLayout';

type ValueRowProps = {
  label: ColorFormat;
  value: string;
  copyValue: string;
  error: string | null;
  copied: boolean;
  onChange: (format: ColorFormat, value: string) => void;
  onBlur: (format: ColorFormat) => void;
  onCopy: (text: string, format: ColorFormat) => void;
};

// Declared at module level: defining it inside the tool component would create a new
// component type on every render, remounting the input and dropping focus after each keystroke.
function ValueRow({ label, value, copyValue, error, copied, onChange, onBlur, onCopy }: ValueRowProps) {
  const inputId = `color-${label.toLowerCase()}`;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
        {label}
      </label>
      <div className="flex gap-2">
        <Input
          id={inputId}
          value={value}
          onChange={(e) => onChange(label, e.target.value)}
          onBlur={() => onBlur(label)}
          spellCheck={false}
          autoComplete="off"
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className={`font-mono text-sm bg-background flex-1 h-9 px-3 ${error ? 'border-destructive focus-visible:ring-destructive/30' : ''}`}
        />
        <Button
          variant="secondary"
          className="w-12 px-0 shrink-0 h-9 cursor-pointer"
          onClick={() => onCopy(copyValue, label)}
          title={`Copy ${label}`}
          aria-label={`Copy ${label}`}
        >
          {copied ? <CheckCircle2 className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
        </Button>
      </div>
      {error && (
        <p id={`${inputId}-error`} className="text-[11px] text-destructive">
          Invalid {label} value. {error}
        </p>
      )}
    </div>
  );
}

export function ColorConverterTool() {
  const {
    state,
    setHex,
    handleFieldChange,
    handleFieldBlur,
    triggerCopy,
  } = useColorConverter();

  const copyToClipboard = async (text: string, format: string) => {
    try {
      await navigator.clipboard.writeText(text);
      triggerCopy(format);
      toast.success(`Copied ${format} to clipboard`);
    } catch {
      toast.error('Failed to copy text');
    }
  };

  const canonicalValues: Record<ColorFormat, string> = {
    HEX: state.hex.toUpperCase(),
    RGB: state.rgbString,
    HSL: state.hslString,
    CMYK: state.cmykString,
  };

  return (
    <ToolLayout
      metadata={TOOL_METADATA}
      faqs={TOOL_FAQS}
      aboutParagraphs={TOOL_ABOUT}
      guide={TOOL_GUIDE}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        {/* Color Visual Picker Card */}
        <Card className="border border-border/80 bg-card shadow-xs">
          <CardContent className="p-6 flex flex-col gap-6">
            <style>{`
              .custom-color-picker .react-colorful {
                width: 100% !important;
                height: 260px !important;
                border-radius: 12px;
                overflow: hidden;
              }
              .custom-color-picker .react-colorful__saturation {
                border-radius: 8px;
              }
              .custom-color-picker .react-colorful__hue {
                height: 14px !important;
                border-radius: 9999px;
                margin-top: 14px;
              }
              .custom-color-picker .react-colorful__pointer {
                width: 20px !important;
                height: 20px !important;
                border: 3px solid #ffffff !important;
                box-shadow: 0 2px 4px rgba(0,0,0,0.2) !important;
              }
            `}</style>

            <div
              className="w-full aspect-video rounded-xl shadow-inner border border-border/50 transition-colors duration-200 flex items-end p-4"
              style={{ backgroundColor: state.hex }}
            >
              <div className="bg-background/80 backdrop-blur-md px-3 py-1.5 rounded-md text-foreground font-mono text-sm font-bold shadow-sm">
                {state.hex.toUpperCase()}
              </div>
            </div>

            <div className="w-full custom-color-picker mt-1">
              <HexColorPicker
                color={state.hex}
                onChange={setHex}
              />
            </div>
          </CardContent>
        </Card>

        {/* Input Form Fields Card */}
        <Card className="border border-border/80 bg-card shadow-xs">
          <CardContent className="p-6 flex flex-col gap-6">
            {(['HEX', 'RGB', 'HSL', 'CMYK'] as const).map((format) => (
              <ValueRow
                key={format}
                label={format}
                value={state.fieldValues[format]}
                copyValue={canonicalValues[format]}
                error={state.fieldErrors[format]}
                copied={state.copiedFormat === format}
                onChange={handleFieldChange}
                onBlur={handleFieldBlur}
                onCopy={copyToClipboard}
              />
            ))}
          </CardContent>
        </Card>
      </div>
    </ToolLayout>
  );
}
export default ColorConverterTool;
