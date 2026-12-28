import type { Verdict } from '@repo/engines/red-flag-checker';

export const VERDICT_STYLES: Record<Verdict, { emoji: string; label: string; box: string; text: string; button: string }> = {
  red: {
    emoji: '🚩',
    label: 'Red flag',
    box: 'border-rose-500/40 bg-rose-500/5',
    text: 'text-rose-600 dark:text-rose-400',
    button: 'border-rose-500/50 hover:bg-rose-500/10 text-rose-700 dark:text-rose-300',
  },
  green: {
    emoji: '💚',
    label: 'Green flag',
    box: 'border-emerald-500/40 bg-emerald-500/5',
    text: 'text-emerald-600 dark:text-emerald-400',
    button: 'border-emerald-500/50 hover:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  },
  depends: {
    emoji: '🟡',
    label: 'It depends',
    box: 'border-amber-500/40 bg-amber-500/5',
    text: 'text-amber-600 dark:text-amber-400',
    button: 'border-amber-500/50 hover:bg-amber-500/10 text-amber-700 dark:text-amber-300',
  },
};
