'use client';

import { useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { PlannerCard } from '@/components/planner/PlannerCard';
import { FactCard } from '@/components/water/FactCard';
import { WaterTracker } from '@/components/water/WaterTracker';
import { addDaysToKey, formatFullDate, formatRelativeDay } from '@/lib/date';
import { useTodayKey } from '@/lib/hooks/useTodayKey';
import { useI18n } from '@/lib/i18n/provider';

/**
 * Today view — qorshaha maalinta + biyo cabista (side by side desktop,
 * isku xigxiga mobile).
 */
export default function TodayPage() {
  const { t, lang } = useI18n();
  const { dayKey, ready } = useTodayKey();
  const [selectedDay, setSelectedDay] = useState<string | null>(null);

  if (!ready || !dayKey) {
    return <DashboardSkeleton />;
  }

  const activeDay = selectedDay ?? dayKey;
  const isTodayView = activeDay === dayKey;
  const hour = new Date().getHours();
  const greeting =
    hour < 12
      ? t.home.greetingMorning
      : hour < 18
        ? t.home.greetingAfternoon
        : t.home.greetingEvening;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-10 pt-5 sm:px-6 lg:pt-8">
      <header className="mb-5 flex flex-wrap items-end justify-between gap-3 sm:mb-6">
        <div className="animate-fade-up">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            {formatRelativeDay(activeDay, lang)}
          </p>
          <h1 className="mt-1 text-2xl font-bold text-balance sm:text-3xl">{greeting} 👋</h1>
          <p className="mt-1 text-sm text-muted-foreground">{t.home.greetingSub}</p>
        </div>

        <div className="flex items-center gap-1.5 rounded-full border border-border/70 bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm">
          <CalendarDays className="size-3.5" aria-hidden="true" />
          {formatFullDate(activeDay, lang)}
        </div>
      </header>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-6">
        <PlannerCard
          dayKey={activeDay}
          isToday={isTodayView}
          onPrevDay={() => setSelectedDay(addDaysToKey(activeDay, -1))}
          onNextDay={() => setSelectedDay(addDaysToKey(activeDay, 1))}
          onGoToday={() => setSelectedDay(dayKey)}
        />

        <div className="flex flex-col gap-4 lg:gap-6">
          <WaterTracker />
          <FactCard dayKey={activeDay} />
        </div>
      </div>
    </div>
  );
}

/** Skeleton — ma jiro "flash" xog khaldan (SSR-safe). */
function DashboardSkeleton() {
  const { t } = useI18n();
  return (
    <div
      className="mx-auto w-full max-w-6xl px-4 pb-10 pt-5 sm:px-6 lg:pt-8"
      aria-busy="true"
    >
      <div className="mb-5 space-y-2.5">
        <div className="h-3 w-24 animate-pulse rounded bg-muted" />
        <div className="h-8 w-56 animate-pulse rounded bg-muted" />
        <div className="h-4 w-64 animate-pulse rounded bg-muted/70" />
      </div>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-6">
        <div className="h-[26rem] animate-pulse rounded-xl border border-border/60 bg-card" />
        <div className="flex flex-col gap-4 lg:gap-6">
          <div className="h-[22rem] animate-pulse rounded-xl border border-border/60 bg-card" />
          <div className="h-36 animate-pulse rounded-xl border border-border/60 bg-card" />
        </div>
      </div>

      <span className="sr-only">{t.common.loading}</span>
    </div>
  );
}
