import { Heart, MessageCircle, Bookmark } from 'lucide-react';
import type { Aesthetic, PaletteRole } from '@repo/engines/aesthetic-color-palette';

/** A small fake profile/post rendered with the palette roles so users see the vibe in use. */
export function PalettePreview({ roles, aesthetic, name, gradient, labelColor }: {
  roles: Record<PaletteRole, string>;
  aesthetic: Aesthetic;
  name: string;
  gradient: string;
  labelColor: string;
}) {
  const { background: bg, surface, text, accent, highlight } = roles;

  return (
    <div className="rounded-2xl p-5 sm:p-6 border border-border/60" style={{ backgroundColor: bg, color: text }} aria-label="Palette preview">
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-full shrink-0" style={{ background: gradient, boxShadow: `0 0 0 3px ${highlight}` }} />
        <div className="min-w-0">
          <p className="font-bold leading-tight truncate" style={{ fontFamily: 'Georgia, serif' }}>{name}</p>
          <p className="text-xs opacity-80">@{aesthetic.id.replace(/-/g, '')} · {aesthetic.mood.join(' · ')}</p>
        </div>
        <button type="button" className="ml-auto rounded-full px-4 py-1.5 text-sm font-semibold shrink-0" style={{ backgroundColor: accent, color: labelColor }}>
          Follow
        </button>
      </div>
      <div className="mt-4 rounded-xl p-4" style={{ backgroundColor: surface }}>
        <div className="h-28 rounded-lg mb-3" style={{ background: gradient }} />
        <p className="text-sm font-semibold">{aesthetic.tagline}</p>
        <p className="text-xs mt-1 opacity-90 leading-relaxed">{aesthetic.description}</p>
        <div className="flex gap-4 mt-3 text-xs" style={{ color: accent }}>
          <span className="flex items-center gap-1"><Heart className="h-3.5 w-3.5" /> 2.4k</span>
          <span className="flex items-center gap-1"><MessageCircle className="h-3.5 w-3.5" /> 186</span>
          <span className="flex items-center gap-1 ml-auto"><Bookmark className="h-3.5 w-3.5" /> Save</span>
        </div>
      </div>
      <p className="text-xs mt-3 opacity-80">
        Fonts: <span className="font-semibold">{aesthetic.fonts.heading}</span> (headings) + <span className="font-semibold">{aesthetic.fonts.body}</span> (body)
      </p>
    </div>
  );
}
