'use client';

import { useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { ZODIAC_SIGNS, ELEMENT_INFO, type SignId } from '@repo/engines/zodiac-compatibility';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

interface SignPickerProps {
  label: string;
  value: SignId;
  error?: string;
  onSelect: (id: SignId) => void;
  onBirthday: (month: number, day: number) => boolean;
}

export function SignPicker({ label, value, error, onSelect, onBirthday }: SignPickerProps) {
  const [month, setMonth] = useState(1);
  const [day, setDay] = useState('');
  const selected = ZODIAC_SIGNS.find((s) => s.id === value);
  const idPrefix = label.toLowerCase().replace(/\s+/g, '-');

  return (
    <Card className="border border-border/80 bg-card shadow-xs">
      <div className="px-5 py-4 border-b border-border/60 flex items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-foreground">{label}</h3>
        {selected && (
          <span className="text-xs text-muted-foreground">
            {selected.dates} · {ELEMENT_INFO[selected.element].label} · {selected.modality}
          </span>
        )}
      </div>
      <CardContent className="p-4 flex flex-col gap-4">
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2" role="radiogroup" aria-label={label}>
          {ZODIAC_SIGNS.map((sign) => {
            const active = sign.id === value;
            return (
              <button
                key={sign.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onSelect(sign.id)}
                className={cn(
                  'flex flex-col items-center gap-0.5 rounded-lg border px-1 py-2 text-xs transition-colors cursor-pointer',
                  active
                    ? 'border-violet-500 bg-violet-500/10 text-foreground font-semibold'
                    : 'border-border/70 hover:bg-muted/60 text-muted-foreground'
                )}
              >
                <span className="text-lg leading-none" style={{ color: ELEMENT_INFO[sign.element].color }}>
                  {sign.symbol}
                </span>
                {sign.name}
              </button>
            );
          })}
        </div>

        <form
          className="flex flex-wrap items-end gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            onBirthday(month, Number(day));
          }}
        >
          <div className="flex flex-col gap-1">
            <label htmlFor={`${idPrefix}-month`} className="text-[11px] font-semibold text-muted-foreground flex items-center gap-1">
              <CalendarDays className="h-3 w-3" /> Don’t know the sign? Birthday
            </label>
            <div className="flex gap-2">
              <select
                id={`${idPrefix}-month`}
                value={month}
                onChange={(e) => setMonth(Number(e.target.value))}
                className="h-9 rounded-md border border-input bg-background px-2 text-sm"
              >
                {MONTHS.map((m, i) => (
                  <option key={m} value={i + 1}>
                    {m}
                  </option>
                ))}
              </select>
              <Input
                aria-label="Day of month"
                inputMode="numeric"
                placeholder="Day"
                value={day}
                onChange={(e) => setDay(e.target.value.replace(/\D/g, '').slice(0, 2))}
                className="h-9 w-20"
              />
              <Button type="submit" variant="outline" className="h-9">
                Find sign
              </Button>
            </div>
          </div>
        </form>
        {error && <p className="text-xs text-destructive -mt-2">{error}</p>}
      </CardContent>
    </Card>
  );
}
