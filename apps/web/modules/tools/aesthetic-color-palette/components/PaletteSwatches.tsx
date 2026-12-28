import { Copy } from 'lucide-react';
import { ROLE_LABELS, type PaletteColor } from '@repo/engines/aesthetic-color-palette';

export function PaletteSwatches({ colors, onCopy }: { colors: PaletteColor[]; onCopy: (hex: string) => void }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
      {colors.map((c) => (
        <button
          key={c.role}
          type="button"
          onClick={() => onCopy(c.hex)}
          title={`Copy ${c.hex}`}
          className="group rounded-xl border border-border/70 overflow-hidden text-left cursor-pointer hover:shadow-md transition-shadow"
        >
          <span className="block h-24 sm:h-28 relative" style={{ backgroundColor: c.hex }}>
            <Copy className="absolute right-2 top-2 h-4 w-4 opacity-0 group-hover:opacity-80 text-white mix-blend-difference" />
          </span>
          <span className="block px-2.5 py-2 bg-card">
            <span className="block text-[10px] uppercase tracking-wider font-bold text-muted-foreground">{ROLE_LABELS[c.role]}</span>
            <span className="block text-xs font-semibold text-foreground truncate">{c.name}</span>
            <span className="block text-xs font-mono text-muted-foreground">{c.hex}</span>
          </span>
        </button>
      ))}
    </div>
  );
}
