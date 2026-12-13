'use client';

import { Progress } from '@/components/ui/progress';
import { useI18n } from '@/lib/i18n/provider';

interface ProgressBarProps {
  done: number;
  total: number;
  percent: number;
}

/** Horumarka maalinta: "3 / 7 la dhammeeyay" + bar. */
export function ProgressBar({ done, total, percent }: ProgressBarProps) {
  const { t } = useI18n();

  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <p className="text-sm font-semibold text-foreground">
          {t.planner.progressLabel(done, total)}
        </p>
        <span className="text-sm font-bold tabular-nums text-primary">{percent}%</span>
      </div>
      <Progress value={percent} label={t.planner.progressAria(done, total)} />
      {total > 0 && percent === 100 ? (
        <p className="mt-2 text-sm font-medium text-primary">{t.planner.allDone}</p>
      ) : null}
    </div>
  );
}
