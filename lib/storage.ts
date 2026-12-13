/**
 * localStorage helpers (MVP persistence layer).
 *
 * ────────────────────────────────────────────────────────────────────────────
 * MUSTAQBALKA (Supabase): halkan ayaa auth/DB lagu xiri doonaa.
 * Meeshaan waa "single source of truth" ee xogta. Marka Supabase lagu daro:
 *
 *   1) `npm i @supabase/supabase-js`
 *   2) Abuur `lib/supabase/client.ts` (browser client, anon key + RLS).
 *   3) Beddel `readJSON` / `writeJSON` calls-ka hooks-ka
 *      (`lib/hooks/usePlanner.ts`, `useWater.ts`, `useSettings.ts`) si ay
 *      ula hadlaan Supabase, tusaale:
 *
 *      const { data } = await supabase
 *        .from('tasks')
 *        .select('*')
 *        .eq('day_key', dayKey)
 *        .order('order', { ascending: true });
 *
 *      await supabase.from('tasks').insert({ user_id: user.id, ...task });
 *
 *   4) Row Level Security: `user_id = auth.uid()` — qof walba xogtiisa kaliya.
 *   5) Sync strategy: optimistic update (UI hore) + debounce 500ms + offline
 *      queue. `KEYS` hoose waa la tirtiri karaa marka DB la isticmaalayo,
 *      laakiin wanaagsan in la hayo sidii cache offline ah (PWA).
 * ────────────────────────────────────────────────────────────────────────────
 */

import {
  APP_SETTINGS_VERSION,
  DEFAULT_SETTINGS,
  DEFAULT_WATER_STATE,
  type AppSettings,
  type Category,
  type Priority,
  type Task,
  type TaskMap,
  type WaterLog,
  type WaterState,
} from '@/lib/types';

const PREFIX = 'lifeos:';

export const KEYS = {
  tasks: `${PREFIX}tasks:v1`,
  water: `${PREFIX}water:v1`,
  settings: `${PREFIX}settings:v1`,
  lang: `${PREFIX}lang:v1`,
  reminderLog: `${PREFIX}reminders-fired:v1`,
} as const;

export function isBrowser(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

/** Akhri JSON si ammaan ah — haddii wax qaldan yihiin, fallback. */
export function readJSON<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

/** Qor JSON — quota errors si ammaan ah ayaa loo qabtaa. */
export function writeJSON<T>(key: string, value: T): boolean {
  if (!isBrowser()) return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeKey(key: string): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}

/** Tirtir dhammaan xogta LifeOS (ma tirtirto app kale). */
export function clearAppData(): void {
  if (!isBrowser()) return;
  Object.values(KEYS).forEach(removeKey);
}

export function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `t_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 9)}`;
}

/* ─────────────────────────── Sanitizers (migration) ────────────────────────── */

const PRIORITY_SET = new Set<Priority>(['high', 'medium', 'low']);
const CATEGORY_SET = new Set<Category>(['work', 'health', 'family', 'study', 'other']);

export function sanitizeTask(raw: unknown, index: number): Task | null {
  if (!raw || typeof raw !== 'object') return null;
  const t = raw as Record<string, unknown>;
  const title = typeof t.title === 'string' ? t.title.trim().slice(0, 140) : '';
  if (!title) return null;

  return {
    id: typeof t.id === 'string' && t.id ? t.id : createId(),
    title,
    priority: PRIORITY_SET.has(t.priority as Priority) ? (t.priority as Priority) : 'medium',
    category: CATEGORY_SET.has(t.category as Category) ? (t.category as Category) : 'other',
    timeBlock: typeof t.timeBlock === 'string' ? t.timeBlock : undefined,
    done: Boolean(t.done),
    createdAt: typeof t.createdAt === 'number' ? t.createdAt : Date.now(),
    completedAt: typeof t.completedAt === 'number' ? t.completedAt : undefined,
    order: typeof t.order === 'number' ? t.order : index,
  };
}

export function sanitizeTaskMap(raw: unknown): TaskMap {
  if (!raw || typeof raw !== 'object') return {};
  const out: TaskMap = {};
  for (const [dayKey, value] of Object.entries(raw as Record<string, unknown>)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dayKey) || !Array.isArray(value)) continue;
    const tasks = value
      .map((item, index) => sanitizeTask(item, index))
      .filter((item): item is Task => item !== null)
      .sort((a, b) => a.order - b.order)
      .map((task, index) => ({ ...task, order: index }));
    out[dayKey] = tasks;
  }
  return out;
}

export function sanitizeWaterLog(raw: unknown): WaterLog {
  if (!raw || typeof raw !== 'object') return {};
  const out: WaterLog = {};
  for (const [dayKey, value] of Object.entries(raw as Record<string, unknown>)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dayKey)) continue;
    const cups = Number(value);
    if (Number.isFinite(cups) && cups >= 0) out[dayKey] = Math.min(40, Math.round(cups));
  }
  return out;
}

export function sanitizeWaterState(raw: unknown): WaterState {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_WATER_STATE, log: {} };
  const w = raw as Record<string, unknown>;
  const goalCups = Number(w.goalCups);
  const perCupMl = Number(w.perCupMl);
  return {
    goalCups: Number.isFinite(goalCups) ? Math.min(24, Math.max(1, Math.round(goalCups))) : 8,
    perCupMl: Number.isFinite(perCupMl) ? Math.min(1000, Math.max(50, Math.round(perCupMl))) : 250,
    log: sanitizeWaterLog(w.log),
  };
}

function clampHour(value: unknown, fallback: number, min = 0, max = 24): number {
  const n = Number(value);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, Math.round(n))) : fallback;
}

function clampTime(value: unknown, fallback: string): string {
  return typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value) ? value : fallback;
}

export function sanitizeSettings(raw: unknown): AppSettings {
  if (!raw || typeof raw !== 'object') return DEFAULT_SETTINGS;
  const s = raw as Record<string, unknown>;
  const reminders = (s.reminders ?? {}) as Record<string, any>;
  const water = (reminders.water ?? {}) as Record<string, unknown>;
  const planner = (reminders.planner ?? {}) as Record<string, unknown>;

  return {
    reminders: {
      water: {
        enabled: typeof water.enabled === 'boolean' ? water.enabled : true,
        intervalHours: [1, 2, 3, 4].includes(Number(water.intervalHours))
          ? Number(water.intervalHours)
          : 2,
        startHour: clampHour(water.startHour, 8, 0, 23),
        endHour: clampHour(water.endHour, 22, 1, 24),
      },
      planner: {
        enabled: typeof planner.enabled === 'boolean' ? planner.enabled : true,
        morningTime: clampTime(planner.morningTime, '07:30'),
        eveningTime: clampTime(planner.eveningTime, '20:00'),
      },
    },
    permissionBannerDismissed:
      typeof s.permissionBannerDismissed === 'boolean' ? s.permissionBannerDismissed : false,
    version: APP_SETTINGS_VERSION,
  };
}
