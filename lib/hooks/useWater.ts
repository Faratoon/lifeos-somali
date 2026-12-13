'use client';

import { useCallback, useMemo } from 'react';
import { useLocalStorageState } from '@/lib/hooks/useLocalStorageState';
import { useTodayKey } from '@/lib/hooks/useTodayKey';
import { KEYS, sanitizeWaterState } from '@/lib/storage';
import { DEFAULT_WATER_STATE, type WaterState } from '@/lib/types';
import { calcStreak, getWeekSeries, progressPercent, toLitres } from '@/lib/water';

/**
 * Water tracker state.
 *
 * MUSTAQBALKA (Supabase): `water_logs(user_id, day_key, cups)`.
 *   upsert({ user_id, day_key, cups }) → unique (user_id, day_key)
 * Goal-na: `profiles.water_goal_cups`.
 */
export function useWater() {
  const { value: state, setValue, ready } = useLocalStorageState<WaterState>(
    KEYS.water,
    DEFAULT_WATER_STATE,
    sanitizeWaterState,
  );
  const { dayKey, ready: dayReady } = useTodayKey();
  const today = dayKey ?? '1970-01-01';

  const todayCups = state.log[today] ?? 0;
  const goal = state.goalCups;
  const perCupMl = state.perCupMl;

  const setTodayCups = useCallback(
    (nextCups: number) => {
      const safe = Math.max(0, Math.min(40, Math.round(nextCups)));
      setValue((prev) => ({ ...prev, log: { ...prev.log, [today]: safe } }));
    },
    [setValue, today],
  );

  const addCup = useCallback(() => setTodayCups(todayCups + 1), [setTodayCups, todayCups]);
  const removeCup = useCallback(() => setTodayCups(todayCups - 1), [setTodayCups, todayCups]);
  const resetToday = useCallback(() => setTodayCups(0), [setTodayCups]);

  const setGoal = useCallback(
    (nextGoal: number) => {
      const safe = Math.max(1, Math.min(24, Math.round(nextGoal)));
      setValue((prev) => ({ ...prev, goalCups: safe }));
    },
    [setValue],
  );

  const incrementGoal = useCallback(() => setGoal(goal + 1), [goal, setGoal]);
  const decrementGoal = useCallback(() => setGoal(goal - 1), [goal, setGoal]);

  const streak = useMemo(() => calcStreak(state.log, goal, today), [state.log, goal, today]);
  const week = useMemo(() => getWeekSeries(state.log, goal, today), [state.log, goal, today]);
  const percent = progressPercent(todayCups, goal);
  const reached = todayCups >= goal;
  const remaining = Math.max(0, goal - todayCups);

  return {
    ready: ready && dayReady,
    todayCups,
    goal,
    perCupMl,
    percent,
    reached,
    remaining,
    streak,
    week,
    litresGoal: toLitres(goal, perCupMl),
    mlToday: todayCups * perCupMl,
    addCup,
    removeCup,
    resetToday,
    setTodayCups,
    setGoal,
    incrementGoal,
    decrementGoal,
  };
}

export type WaterApi = ReturnType<typeof useWater>;
