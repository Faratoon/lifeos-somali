import { cn } from '@/lib/utils';

/**
 * Logo mark — biyo (drop) + check (planner) = LifeOS.
 * SVG inline ah (fudud, ma u baahna image).
 */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-lagoon-500 to-lagoon-700 shadow-soft',
        className,
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="none" focusable="false">
        <path
          d="M12 3.2c2.9 3.3 5.4 6 5.4 8.9a5.4 5.4 0 0 1-10.8 0c0-2.9 2.5-5.6 5.4-8.9Z"
          fill="#FFFFFF"
          fillOpacity="0.95"
        />
        <path
          d="M9.6 12.3l1.7 1.8 3-3.4"
          stroke="#146258"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
