'use client';

import { createContext, useCallback, useContext, useMemo } from 'react';
import { useLocalStorageState } from '@/lib/hooks/useLocalStorageState';
import { KEYS, sanitizeSettings } from '@/lib/storage';
import {
  DEFAULT_SETTINGS,
  type AppSettings,
  type PlannerReminderSettings,
  type WaterReminderSettings,
} from '@/lib/types';

/**
 * Settings state — hal instance oo context ah (layout ayaa bixiya).
 * Sabab: scheduler-ka (layout) iyo settings page waa in ay isku xog isticmaalaan.
 *
 * MUSTAQBALKA (Supabase): `user_settings` table (1 row per user) ama
 * `profiles` columns (water_goal, reminder times). Sync debounce 500ms.
 */

interface SettingsApi {
  settings: AppSettings;
  ready: boolean;
  updateWater: (patch: Partial<WaterReminderSettings>) => void;
  updatePlanner: (patch: Partial<PlannerReminderSettings>) => void;
  dismissPermissionBanner: () => void;
  resetSettings: () => void;
}

const SettingsContext = createContext<SettingsApi | null>(null);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const { value: settings, setValue, ready } = useLocalStorageState<AppSettings>(
    KEYS.settings,
    DEFAULT_SETTINGS,
    sanitizeSettings,
  );

  const updateWater = useCallback(
    (patch: Partial<WaterReminderSettings>) => {
      setValue((prev) => ({
        ...prev,
        reminders: { ...prev.reminders, water: { ...prev.reminders.water, ...patch } },
      }));
    },
    [setValue],
  );

  const updatePlanner = useCallback(
    (patch: Partial<PlannerReminderSettings>) => {
      setValue((prev) => ({
        ...prev,
        reminders: { ...prev.reminders, planner: { ...prev.reminders.planner, ...patch } },
      }));
    },
    [setValue],
  );

  const dismissPermissionBanner = useCallback(() => {
    setValue((prev) => ({ ...prev, permissionBannerDismissed: true }));
  }, [setValue]);

  const resetSettings = useCallback(() => {
    setValue(DEFAULT_SETTINGS);
  }, [setValue]);

  const value = useMemo<SettingsApi>(
    () => ({
      settings,
      ready,
      updateWater,
      updatePlanner,
      dismissPermissionBanner,
      resetSettings,
    }),
    [settings, ready, updateWater, updatePlanner, dismissPermissionBanner, resetSettings],
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): SettingsApi {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings waa in lagu isticmaalaa gudaha <SettingsProvider>.');
  }
  return context;
}

export type { SettingsApi };
