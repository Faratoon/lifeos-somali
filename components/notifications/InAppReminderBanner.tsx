'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Droplets, X, ClipboardList, BellRing } from 'lucide-react';
import { REMINDER_EVENT, type ReminderPayload } from '@/lib/notifications';
import { useI18n } from '@/lib/i18n/provider';

/**
 * In-app fallback: haddii browser-ku taageerin notifications (ama la diiday),
 * xasuusintu waxay ku soo baxdaa banner jilicsan gudaha app-ka.
 */
export function InAppReminderBanner() {
  const { t } = useI18n();
  const [payload, setPayload] = useState<ReminderPayload | null>(null);

  useEffect(() => {
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<ReminderPayload>).detail;
      if (detail) setPayload(detail);
    };

    window.addEventListener(REMINDER_EVENT, handler);
    return () => window.removeEventListener(REMINDER_EVENT, handler);
  }, []);

  // Auto-dismiss 12s
  useEffect(() => {
    if (!payload) return;
    const timer = window.setTimeout(() => setPayload(null), 12_000);
    return () => window.clearTimeout(timer);
  }, [payload]);

  const Icon = payload?.kind === 'water' ? Droplets : payload?.kind === 'test' ? BellRing : ClipboardList;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center px-4 pb-4 safe-bottom">
      <AnimatePresence>
        {payload ? (
          <motion.div
            key={payload.id}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            role="status"
            aria-live="polite"
            className="pointer-events-auto flex w-full max-w-md items-start gap-3 rounded-2xl border border-border bg-card p-4 shadow-lift"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-lagoon-100 text-lagoon-700">
              <Icon className="size-5" aria-hidden="true" />
            </span>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-foreground">{payload.title}</p>
              <p className="mt-0.5 text-sm leading-snug text-muted-foreground">{payload.body}</p>
              <p className="mt-1.5 text-[11px] text-muted-foreground/80">
                {t.notifications.inAppFallbackNote}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setPayload(null)}
              aria-label={t.notifications.dismiss}
              className="flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
