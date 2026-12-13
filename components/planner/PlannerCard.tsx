'use client';

import { ChevronLeft, ChevronRight, Eraser, ListChecks, RotateCcw } from 'lucide-react';
import { AddTask } from '@/components/planner/AddTask';
import { ProgressBar } from '@/components/planner/ProgressBar';
import { TaskList } from '@/components/planner/TaskList';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { usePlanner } from '@/lib/hooks/usePlanner';
import { useI18n } from '@/lib/i18n/provider';
import { formatFullDate } from '@/lib/date';

interface PlannerCardProps {
  dayKey: string;
  isToday: boolean;
  onPrevDay: () => void;
  onNextDay: () => void;
  onGoToday: () => void;
}

/**
 * Qorshaha maalinta — card buuxa (progress + add + list).
 */
export function PlannerCard({
  dayKey,
  isToday,
  onPrevDay,
  onNextDay,
  onGoToday,
}: PlannerCardProps) {
  const { t, lang } = useI18n();
  const planner = usePlanner(dayKey);

  return (
    <Card className="overflow-hidden">
      <CardHeader className="gap-4 pb-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <ListChecks className="size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <CardTitle>{t.planner.title}</CardTitle>
              <CardDescription className="mt-0.5 truncate">
                {formatFullDate(dayKey, lang)}
              </CardDescription>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={onPrevDay}
              aria-label={t.planner.prevDay}
              title={t.planner.prevDay}
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={onNextDay}
              aria-label={t.planner.nextDay}
              title={t.planner.nextDay}
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        {!isToday ? (
          <Button variant="secondary" size="sm" onClick={onGoToday} className="w-fit">
            <RotateCcw className="size-3.5" aria-hidden="true" />
            {t.planner.goToday}
          </Button>
        ) : null}

        {planner.ready && planner.total > 0 ? (
          <ProgressBar done={planner.done} total={planner.total} percent={planner.percent} />
        ) : !planner.ready ? (
          <div className="space-y-2" aria-hidden="true">
            <div className="h-4 w-40 animate-pulse rounded bg-muted" />
            <div className="h-2.5 w-full animate-pulse rounded-full bg-muted" />
          </div>
        ) : null}
      </CardHeader>

      <CardContent className="space-y-4">
        <AddTask onAdd={planner.addTask} />

        {planner.ready ? (
          <>
            {planner.total > 0 ? (
              <div className="flex items-center justify-between gap-2 border-t border-border/70 pt-3">
                <p className="text-xs font-medium text-muted-foreground">
                  {t.planner.tasksCount(planner.total)}
                  {planner.total > 1 ? ` · ${t.planner.sortHint}` : ''}
                </p>
                {planner.done > 0 ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={planner.clearCompleted}
                    className="h-7 px-2 text-xs text-muted-foreground hover:text-foreground"
                  >
                    <Eraser className="size-3.5" aria-hidden="true" />
                    {t.planner.clearDone}
                  </Button>
                ) : null}
              </div>
            ) : null}

            <TaskList
              tasks={planner.tasks}
              onToggle={planner.toggleTask}
              onDelete={planner.deleteTask}
              onReorder={planner.reorderTasks}
            />
          </>
        ) : (
          <div className="space-y-2" aria-hidden="true">
            {[0, 1, 2].map((index) => (
              <div key={index} className="h-16 animate-pulse rounded-xl bg-muted/60" />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
