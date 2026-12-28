import { RotateCcw, Wand2, Blend } from 'lucide-react';
import type { Aesthetic, PaletteAdjustments } from '@repo/engines/aesthetic-color-palette';
import { Button } from '@/components/ui/button';

interface PaletteControlsProps {
  aesthetics: Aesthetic[];
  currentId: string;
  blendWithId: string | null;
  blendAmount: number;
  adjustments: PaletteAdjustments;
  accessible: boolean;
  failing: number;
  onBlendWith: (id: string | null) => void;
  onBlendAmount: (n: number) => void;
  onAdjust: (key: keyof PaletteAdjustments, value: number) => void;
  onAccessible: (on: boolean) => void;
  onReset: () => void;
}

const SLIDERS: { key: keyof PaletteAdjustments; label: string; min: number; max: number; left: string; right: string }[] = [
  { key: 'warmth', label: 'Warmth', min: -100, max: 100, left: 'Cooler', right: 'Warmer' },
  { key: 'lightness', label: 'Lightness', min: -30, max: 30, left: 'Darker', right: 'Lighter' },
  { key: 'saturation', label: 'Saturation', min: -50, max: 50, left: 'Muted', right: 'Vivid' },
];

export function PaletteControls(p: PaletteControlsProps) {
  return (
    <div className="flex flex-col gap-5">
      {SLIDERS.map((s) => (
        <div key={s.key} className="flex flex-col gap-1">
          <div className="flex justify-between text-xs">
            <label htmlFor={`adj-${s.key}`} className="font-semibold text-foreground">{s.label}</label>
            <span className="font-mono text-muted-foreground">{p.adjustments[s.key] > 0 ? '+' : ''}{p.adjustments[s.key]}</span>
          </div>
          <input
            id={`adj-${s.key}`}
            type="range"
            min={s.min}
            max={s.max}
            value={p.adjustments[s.key]}
            onChange={(e) => p.onAdjust(s.key, Number(e.target.value))}
            className="w-full accent-violet-500"
          />
          <div className="flex justify-between text-[10px] text-muted-foreground">
            <span>{s.left}</span>
            <span>{s.right}</span>
          </div>
        </div>
      ))}

      <div className="flex flex-col gap-2 border-t border-border/60 pt-4">
        <label htmlFor="blend-with" className="text-xs font-semibold text-foreground flex items-center gap-1.5">
          <Blend className="h-3.5 w-3.5" /> Vibe blender
        </label>
        <select
          id="blend-with"
          value={p.blendWithId ?? ''}
          onChange={(e) => p.onBlendWith(e.target.value || null)}
          className="h-9 rounded-md border border-input bg-background px-2 text-sm"
        >
          <option value="">No blend</option>
          {p.aesthetics.filter((a) => a.id !== p.currentId).map((a) => (
            <option key={a.id} value={a.id}>× {a.name}</option>
          ))}
        </select>
        {p.blendWithId && (
          <>
            <input
              type="range"
              min={10}
              max={90}
              value={Math.round(p.blendAmount * 100)}
              onChange={(e) => p.onBlendAmount(Number(e.target.value) / 100)}
              aria-label="Blend amount"
              className="w-full accent-violet-500"
            />
            <p className="text-[10px] text-muted-foreground">Accent colours mixed {Math.round(p.blendAmount * 100)}% toward the second aesthetic.</p>
          </>
        )}
      </div>

      <div className="flex flex-wrap gap-2 border-t border-border/60 pt-4">
        <Button
          variant={p.accessible ? 'default' : 'outline'}
          onClick={() => p.onAccessible(!p.accessible)}
          className="gap-1.5"
        >
          <Wand2 className="h-3.5 w-3.5" />
          {p.accessible ? 'Contrast fixed' : p.failing > 0 ? `Fix contrast (${p.failing})` : 'Lock contrast'}
        </Button>
        <Button variant="ghost" onClick={p.onReset} className="gap-1.5">
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </Button>
      </div>
    </div>
  );
}
