'use client';

import { formatWeekdayLong, formatWeekdayShort, isToday } from '@/lib/date';
import { useI18n } from '@/lib/i18n/provider';
import type { WeekPoint } from '@/lib/water';
import { cn } from '@/lib/utils';

interface WeekChartProps {
  week: WeekPoint[];
  goal: number;
}

/** 7-dii maalmood ee ugu dambeeyay — mini bar chart. */
export function WeekChart({ week, goal }: WeekChartProps) {
  const { t, lang } = useI18n();

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <p className="text-xs font-semibold text-muted-foreground">{t.water.weekTitle}</p>
      </div>

      <div className="flex h-24 items-end justify-between gap-1.5" role="list">
        {week.map((point) => {
          const today = isToday(point.dayKey);
          const height = point.cups === 0 ? 5 : Math.max(10, point.ratio * 100);
          const label = t.water.weekAria(
            formatWeekdayLong(point.dayKey, lang),
            point.cups,
            goal,
          );

          return (
            <div
              key={point.dayKey}
              role="listitem"
              aria-label={label}
              title={label}
              className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
            >
              {point.cups > 0 ? (
                <span className="text-[10px] font-semibold tabular-nums text-muted-foreground">
                  {point.cups}
                </span>
              ) : (
                <span className="text-[10px] text-transparent" aria-hidden="true">0</span>
              )}
              <div className="flex h-14 w-full items-end overflow-hidden rounded-md bg-muted">
                <div
                  className={cn(
                    'w-full rounded-md transition-[height] duration-500',
                    point.reached
                      ? 'bg-gradient-to-t from-lagoon-600 to-lagoon-400'
                      : 'bg-gradient-to-t from-lagoon-500/80 to-lagoon-300',
                    point.cups === 0 && 'bg-muted-foreground/20 bg-none',
                  )}
                  style={{ height: `${height}%` }}
                />
              </div>
              <span
                className={cn(
                  'text-[10px] font-medium uppercase tracking-wide',
                  today ? 'text-primary' : 'text-muted-foreground',
                )}
              >
                {formatWeekdayShort(point.dayKey, lang)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
