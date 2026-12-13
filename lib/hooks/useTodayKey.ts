'use client';

import { useEffect, useState } from 'react';
import { todayKey } from '@/lib/date';

/**
 * Maalinta hadda ("YYYY-MM-DD") oo iskeed u cusboonaata marka saqda dhexe timaaddo.
 * `ready=false` marka hore (SSR-safe).
 */
export function useTodayKey() {
  const [dayKey, setDayKey] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => setDayKey((prev) => {
      const next = todayKey();
      return next === prev ? prev : next;
    });

    sync();
    const interval = window.setInterval(sync, 60_000);
    document.addEventListener('visibilitychange', sync);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  return { dayKey, ready: dayKey !== null };
}
