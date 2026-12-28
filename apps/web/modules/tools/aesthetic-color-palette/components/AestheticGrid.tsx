import type { Aesthetic } from '@repo/engines/aesthetic-color-palette';
import { cn } from '@/lib/utils';

export function AestheticGrid({ aesthetics, selectedId, onSelect }: {
  aesthetics: Aesthetic[];
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2" role="radiogroup" aria-label="Aesthetic">
      {aesthetics.map((a) => {
        const active = a.id === selectedId;
        return (
          <button
            key={a.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onSelect(a.id)}
            className={cn(
              'rounded-xl border p-2 text-left transition-all cursor-pointer',
              active ? 'border-foreground ring-2 ring-foreground/20' : 'border-border/70 hover:border-foreground/40'
            )}
          >
            <span className="flex h-8 rounded-md overflow-hidden" aria-hidden>
              {a.colors.map((c) => (
                <span key={c.role} className="flex-1" style={{ backgroundColor: c.hex }} />
              ))}
            </span>
            <span className="block mt-1.5 text-xs font-semibold text-foreground truncate">{a.name}</span>
          </button>
        );
      })}
    </div>
  );
}
