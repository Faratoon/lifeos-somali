'use client';

import { Button } from '@/components/ui/button';
import { useI18n } from '@/lib/i18n/provider';

interface EmptyTasksProps {
  /** Riix "ku dar" → input-ka foomka ayaa focus la siinayaa. */
  onAddClick?: () => void;
}

/**
 * Empty state — qurux badan, kalsooni leh (ma aha mid "xun").
 */
export function EmptyTasks({ onAddClick }: EmptyTasksProps) {
  const { t } = useI18n();

  return (
    <div className="flex flex-col items-center rounded-xl border border-dashed border-border/90 bg-muted/30 px-5 py-9 text-center">
      <svg
        viewBox="0 0 160 120"
        className="mb-4 h-24 w-32"
        role="img"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="empty-sun" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F1DBB8" />
            <stop offset="100%" stopColor="#D9A25C" />
          </linearGradient>
          <linearGradient id="empty-card" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#F3F7F5" />
          </linearGradient>
        </defs>

        {/* Sun / horizon */}
        <circle cx="118" cy="34" r="16" fill="url(#empty-sun)" opacity="0.85" />
        <path
          d="M12 96c18-10 32-10 48 0s32 10 52 0 22-8 36-3"
          fill="none"
          stroke="#AEE6D8"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Checklist card */}
        <rect
          x="34"
          y="26"
          width="66"
          height="60"
          rx="10"
          fill="url(#empty-card)"
          stroke="#D6F3EB"
          strokeWidth="2"
        />
        <rect x="44" y="38" width="34" height="4" rx="2" fill="#AEE6D8" />
        <circle cx="47" cy="54" r="5" fill="#3FB59E" />
        <path
          d="M44.8 54.2l1.6 1.7 2.8-3.2"
          fill="none"
          stroke="#fff"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="57" y="52" width="28" height="3.5" rx="1.75" fill="#D6F3EB" />
        <circle cx="47" cy="70" r="5" fill="none" stroke="#AEE6D8" strokeWidth="2" />
        <rect x="57" y="68" width="22" height="3.5" rx="1.75" fill="#EFFAF7" />

        {/* Floating dots */}
        <circle cx="26" cy="52" r="3" fill="#F1DBB8" />
        <circle cx="132" cy="72" r="4" fill="#D6F3EB" />
        <circle cx="20" cy="80" r="2.5" fill="#AEE6D8" />
      </svg>

      <h3 className="font-display text-base font-semibold text-foreground">
        {t.planner.emptyTitle}
      </h3>
      <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-muted-foreground text-balance">
        {t.planner.emptyBody}
      </p>
      {onAddClick ? (
        <Button variant="secondary" size="sm" className="mt-4" onClick={onAddClick}>
          {t.planner.emptyCta}
        </Button>
      ) : null}
    </div>
  );
}
