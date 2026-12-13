import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 0 - 100 */
  value: number;
  /** Midabka bar-ka (gradient) */
  indicatorClassName?: string;
  label?: string;
}

/**
 * Progress bar fudud (role="progressbar" — accessible).
 * Width-ka wuu is-beddelaa si jilicsan (CSS transition).
 */
export function Progress({
  value,
  className,
  indicatorClassName,
  label,
  ...props
}: ProgressProps) {
  const safe = Math.min(100, Math.max(0, value));
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(safe)}
      aria-label={label}
      className={cn('h-2.5 w-full overflow-hidden rounded-full bg-muted', className)}
      {...props}
    >
      <div
        className={cn(
          'h-full rounded-full bg-gradient-to-r from-lagoon-400 via-lagoon-500 to-lagoon-600 transition-[width] duration-500 ease-out',
          indicatorClassName,
        )}
        style={{ width: `${safe}%` }}
      />
    </div>
  );
}
