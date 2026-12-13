import { addDaysToKey, lastNDays } from '@/lib/date';
import type { WaterLog } from '@/lib/types';

/**
 * Xisaabinta biyaha (pure functions — fudud in la test-gareeyo).
 */

/** Maalmo isku xigta oo yoolka la gaaray (maanta ama shalay laga bilaabo). */
export function calcStreak(log: WaterLog, goal: number, today: string): number {
  if (goal <= 0) return 0;

  let cursor = today;
  // Haddii maanta aan weli la gaarin, streak-ku ma jabin — shalay ka bilow.
  if ((log[cursor] ?? 0) < goal) {
    cursor = addDaysToKey(cursor, -1);
    if ((log[cursor] ?? 0) < goal) return 0;
  }

  let streak = 0;
  // Xaddid 10 sano si aan loop-ku u noqon xad-dhaaf.
  for (let i = 0; i < 3650; i += 1) {
    if ((log[cursor] ?? 0) >= goal) {
      streak += 1;
      cursor = addDaysToKey(cursor, -1);
    } else {
      break;
    }
  }
  return streak;
}

export interface WeekPoint {
  dayKey: string;
  cups: number;
  reached: boolean;
  ratio: number;
}

/** 7-dii maalmood ee ugu dambeeyay (oo maanta ku jirto). */
export function getWeekSeries(
  log: WaterLog,
  goal: number,
  today: string,
  days = 7,
): WeekPoint[] {
  const safeGoal = Math.max(1, goal);
  return lastNDays(days, today).map((dayKey) => {
    const cups = log[dayKey] ?? 0;
    return {
      dayKey,
      cups,
      reached: cups >= safeGoal,
      ratio: Math.min(1, cups / safeGoal),
    };
  });
}

/** 8 koob * 250ml = 2.0 L */
export function toLitres(cups: number, perCupMl: number): string {
  return ((cups * perCupMl) / 1000).toFixed(1);
}

/** "2.0 L" → 8 koob? Haa, laakiin waa jajab — halkan kaliya bandhig. */
export function progressPercent(cups: number, goal: number): number {
  if (goal <= 0) return 0;
  return Math.min(100, Math.round((cups / goal) * 100));
}
