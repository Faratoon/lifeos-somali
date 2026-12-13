'use client';

import { Droplets, Minus, Plus, RotateCcw } from 'lucide-react';
import { StreakCounter } from '@/components/water/StreakCounter';
import { WaterGlass } from '@/components/water/WaterGlass';
import { WeekChart } from '@/components/water/WeekChart';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useWater } from '@/lib/hooks/useWater';
import { useI18n } from '@/lib/i18n/provider';
import { cn } from '@/lib/utils';

/**
 * Water tracker — bottle animation, cups, goal, streak, 7-day chart.
 */
export function WaterTracker() {
  const { t } = useI18n();
  const water = useWater();

  return (
    <Card>
      <CardHeader className="gap-3 pb-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-lagoon-100 text-lagoon-700">
              <Droplets className="size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <CardTitle>{t.water.title}</CardTitle>
              <CardDescription className="mt-0.5">{t.water.subtitle}</CardDescription>
            </div>
          </div>
          {water.ready ? <StreakCounter streak={water.streak} className="shrink-0" /> : null}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Bottle + stats */}
        <div className="flex items-center gap-4 rounded-xl bg-gradient-to-br from-lagoon-50 to-sand-50 p-3 sm:gap-5 sm:p-4">
          <div className="shrink-0">
            <WaterGlass
              cups={water.todayCups}
              goal={water.goal}
              ariaLabel={t.water.bottleAria(water.percent)}
            />
          </div>

          <div className="min-w-0 flex-1">
            <p className="flex items-baseline gap-1 font-display">
              <span className="text-4xl font-bold tabular-nums text-lagoon-800">
                {water.todayCups}
              </span>
              <span className="text-lg font-semibold text-muted-foreground">/ {water.goal}</span>
            </p>
            <p className="text-sm text-muted-foreground">
              {t.common.cups} · {t.water.mlLabel(water.mlToday)}
            </p>

            <div className="mt-3 flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={water.removeCup}
                disabled={water.todayCups === 0}
                aria-label={t.water.removeCup}
                title={t.water.removeCup}
                className="size-9 rounded-full bg-card"
              >
                <Minus className="size-4" aria-hidden="true" />
              </Button>
              <Button
                size="icon"
                onClick={water.addCup}
                aria-label={t.water.addCup}
                title={t.water.addCup}
                className="size-9 rounded-full"
              >
                <Plus className="size-4" aria-hidden="true" />
              </Button>
            </div>

            <p
              aria-live="polite"
              className={cn(
                'mt-3 text-xs font-semibold leading-snug',
                water.reached ? 'text-primary' : 'text-muted-foreground',
              )}
            >
              {water.reached
                ? t.water.goalReached
                : water.todayCups === 0
                  ? t.water.startFirst
                  : t.water.almostThere(water.remaining)}
            </p>
          </div>
        </div>

        {/* Cups */}
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label={t.water.progressAria(water.todayCups, water.goal)}
        >
          {Array.from({ length: water.goal }).map((_, index) => {
            const filled = index < water.todayCups;
            return (
              <button
                key={index}
                type="button"
                aria-pressed={filled}
                aria-label={t.water.cupAria(index + 1, filled, water.goal)}
                onClick={() =>
                  water.setTodayCups(filled && index + 1 === water.todayCups ? index : index + 1)
                }
                className={cn(
                  'h-9 w-7 shrink-0 rounded-md border transition-all duration-200 sm:h-14 sm:w-11',
                  filled
                    ? 'border-lagoon-500/50 bg-gradient-to-b from-lagoon-300 to-lagoon-500 shadow-sm'
                    : 'border-border bg-muted/60 hover:border-lagoon-400/70 hover:bg-lagoon-50',
                )}
              />
            );
          })}

          {water.todayCups > 0 ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={water.resetToday}
              className="ml-auto h-7 px-2 text-xs text-muted-foreground hover:text-foreground"
            >
              <RotateCcw className="size-3" aria-hidden="true" />
              {t.water.resetToday}
            </Button>
          ) : null}
        </div>

        {/* Goal */}
        <div className="flex items-center justify-between gap-3 rounded-xl bg-muted/50 px-3 py-2">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-foreground">{t.water.goalTitle}</p>
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              {t.water.goalLine(water.goal, water.litresGoal)}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <Button
              variant="outline"
              size="icon-sm"
              onClick={water.decrementGoal}
              disabled={water.goal <= 1}
              aria-label={t.water.goalDecrease}
              title={t.water.goalDecrease}
              className="rounded-full bg-card"
            >
              <Minus className="size-3.5" aria-hidden="true" />
            </Button>
            <span className="w-6 text-center text-sm font-bold tabular-nums">{water.goal}</span>
            <Button
              variant="outline"
              size="icon-sm"
              onClick={water.incrementGoal}
              disabled={water.goal >= 24}
              aria-label={t.water.goalIncrease}
              title={t.water.goalIncrease}
              className="rounded-full bg-card"
            >
              <Plus className="size-3.5" aria-hidden="true" />
            </Button>
          </div>
        </div>

        {/* 7-day history */}
        {water.ready ? <WeekChart week={water.week} goal={water.goal} /> : null}
      </CardContent>
    </Card>
  );
}
