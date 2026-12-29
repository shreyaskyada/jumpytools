'use client';

import type { ReactNode } from 'react';

import { Shuffle, Palette, ShieldCheck, Code2, SlidersHorizontal } from 'lucide-react';
import { toast } from 'sonner';
import {
  useAestheticPalette,
  TOOL_METADATA,
  TOOL_FAQS,
  TOOL_ABOUT,
  TOOL_GUIDE,
} from '@repo/engines/aesthetic-color-palette';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AestheticGrid } from './components/AestheticGrid';
import { PaletteSwatches } from './components/PaletteSwatches';
import { PalettePreview } from './components/PalettePreview';
import { ContrastChecks } from './components/ContrastChecks';
import { PaletteControls } from './components/PaletteControls';
import { ExportPanel } from './components/ExportPanel';

async function copy(text: string, message: string) {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(message);
  } catch {
    toast.error('Could not access the clipboard');
  }
}

function Panel({ title, icon, children }: { title: string; icon: ReactNode; children: ReactNode }) {
  return (
    <Card className="border border-border/80 bg-card shadow-xs">
      <div className="px-5 py-3.5 border-b border-border/60">
        <h3 className="text-sm font-semibold flex items-center gap-2 text-foreground">
          {icon} {title}
        </h3>
      </div>
      <CardContent className="p-5">{children}</CardContent>
    </Card>
  );
}

export function AestheticColorPaletteTool() {
  const tool = useAestheticPalette();
  const { state } = tool;

  return (
    <ToolLayout metadata={TOOL_METADATA} faqs={TOOL_FAQS} aboutParagraphs={TOOL_ABOUT} guide={TOOL_GUIDE}>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-semibold text-foreground">Pick a vibe</p>
            <Button variant="outline" size="sm" onClick={tool.surprise} className="gap-1.5">
              <Shuffle className="h-3.5 w-3.5" /> Surprise me
            </Button>
          </div>
          <AestheticGrid aesthetics={tool.aesthetics} selectedId={state.aesthetic.id} onSelect={tool.selectAesthetic} />
        </div>

        <div>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-3">
            <p className="text-2xl font-black tracking-tight text-foreground">{state.name}</p>
            <p className="text-sm text-muted-foreground">{state.aesthetic.tagline}</p>
          </div>
          <PaletteSwatches colors={state.colors} onCopy={(hex) => copy(hex, `Copied ${hex}`)} />
          <div className="h-10 rounded-xl mt-2 border border-border/60" style={{ background: state.gradient }} title="Palette gradient" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-6 items-start">
          <div className="flex flex-col gap-6">
            <Panel title="Live preview" icon={<Palette className="h-4 w-4 text-violet-500" />}>
              <PalettePreview
                roles={state.roles}
                aesthetic={state.aesthetic}
                name={state.name}
                gradient={state.gradient}
                labelColor={state.labelColor}
              />
            </Panel>
            <Panel title="Export" icon={<Code2 className="h-4 w-4 text-violet-500" />}>
              <ExportPanel
                format={state.exportFormat}
                code={state.exportCode}
                onFormat={tool.setExportFormat}
                onCopy={() => copy(state.exportCode, 'Palette code copied')}
              />
            </Panel>
          </div>
          <div className="flex flex-col gap-6">
            <Panel title={`Contrast checks (WCAG 2.2)${state.failing ? ` — ${state.failing} failing` : ' — all pass'}`} icon={<ShieldCheck className="h-4 w-4 text-emerald-500" />}>
              <ContrastChecks checks={state.checks} />
            </Panel>
            <Panel title="Adjust & blend" icon={<SlidersHorizontal className="h-4 w-4 text-violet-500" />}>
              <PaletteControls
                aesthetics={tool.aesthetics}
                currentId={state.aesthetic.id}
                blendWithId={state.blendWith?.id ?? null}
                blendAmount={state.blendAmount}
                adjustments={state.adjustments}
                accessible={state.accessible}
                failing={state.failing}
                onBlendWith={tool.setBlendWith}
                onBlendAmount={tool.setBlendAmount}
                onAdjust={tool.setAdjustment}
                onAccessible={tool.setAccessible}
                onReset={tool.resetAdjustments}
              />
            </Panel>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}

export default AestheticColorPaletteTool;
