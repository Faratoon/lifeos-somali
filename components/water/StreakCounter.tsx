'use client';

import { Flame } from 'lucide-react';
import { useI18n } from '@/lib/i18n/provider';
import { cn } from '@/lib/utils';

interface StreakCounterProps {
  streak: number;
  className?: string;
}

/** Maalmo isku xigta oo yoolka biyaha la gaaray. */
export function StreakCounter({ streak, className }: StreakCounterProps) {
  const { t } = useI18n();
  const label = streak > 0 ? t.water.streakValue(streak) : t.water.streakZero;

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold',
        streak > 0 ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground',
        className,
      )}
      title={label}
    >
      <Flame
        className={cn('size-3.5', streak > 0 ? 'text-[#D97706]' : 'text-muted-foreground/70')}
        aria-hidden="true"
      />
      <span className="tabular-nums">{streak}</span>
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" className="max-w-[7.5rem] truncate font-medium">
        {t.water.streakTitle}
      </span>
    </div>
  );
}
