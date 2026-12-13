'use client';

import { useEffect, useRef } from 'react';
import {
  dispatchInAppReminder,
  startReminderScheduler,
  type ReminderSchedulerOptions,
} from '@/lib/notifications';
import type { AppSettings, Lang } from '@/lib/types';

/**
 * Hook wrapper: scheduler-ku wuxuu akhristaa settings-ka ugu dambeeyay
 * (refs) isagoo aan dib u bilaabmin marka setting beddelmo.
 */
export function useReminderScheduler(
  settings: AppSettings,
  lang: Lang,
  ready: boolean,
  onInApp?: ReminderSchedulerOptions['onInApp'],
) {
  const settingsRef = useRef(settings);
  const langRef = useRef(lang);
  const onInAppRef = useRef(onInApp);

  settingsRef.current = settings;
  langRef.current = lang;
  onInAppRef.current = onInApp;

  useEffect(() => {
    if (!ready) return;
    return startReminderScheduler({
      getSettings: () => settingsRef.current,
      getLang: () => langRef.current,
      onInApp: (payload) => {
        if (onInAppRef.current) onInAppRef.current(payload);
        else dispatchInAppReminder(payload);
      },
    });
  }, [ready]);
}
