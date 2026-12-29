import { LifeBuoy } from 'lucide-react';
import { SUPPORT_RESOURCES } from '@repo/engines/red-flag-checker';

export function SafetyNote() {
  return (
    <div className="rounded-xl border border-sky-500/40 bg-sky-500/5 p-4 text-sm">
      <p className="font-semibold flex items-center gap-2 text-sky-700 dark:text-sky-300 mb-2">
        <LifeBuoy className="h-4 w-4" /> This can be a sign of a controlling relationship. Support is available:
      </p>
      <ul className="space-y-1 text-foreground/90">
        {SUPPORT_RESOURCES.map((r) => (
          <li key={r.label}>
            <span className="font-semibold">{r.label}:</span> {r.detail}
          </li>
        ))}
      </ul>
    </div>
  );
}
