/**
 * Noocyada xogta app-ka (data types).
 * NOTE (Supabase mustaqbalka): noocyadan waxaa si toos ah loogu beddeli karaa
 * generated database types — fiiri `lib/storage.ts` iyo README.
 */

export type Lang = 'so' | 'en';

export type Priority = 'high' | 'medium' | 'low';

export type Category = 'work' | 'health' | 'family' | 'study' | 'other';

export interface Task {
  id: string;
  title: string;
  priority: Priority;
  category: Category;
  /** "HH:MM" (24h) — ikhtiyaar / optional time block */
  timeBlock?: string;
  done: boolean;
  createdAt: number;
  completedAt?: number;
  /** Kala hormarinta gudaha maalinta (drag & drop) */
  order: number;
}

/** Maalin (YYYY-MM-DD) -> hawlo */
export type TaskMap = Record<string, Task[]>;

export interface NewTaskInput {
  title: string;
  priority: Priority;
  category: Category;
  timeBlock?: string;
}

/** Maalin (YYYY-MM-DD) -> tirada koobabka la cabbay */
export type WaterLog = Record<string, number>;

export interface WaterState {
  goalCups: number;
  perCupMl: number;
  log: WaterLog;
}

export interface WaterReminderSettings {
  enabled: boolean;
  /** Kasta imisa saacadood */
  intervalHours: number;
  /** 0 - 23 */
  startHour: number;
  /** 1 - 24 (dhammaadka, aan la gelin) */
  endHour: number;
}

export interface PlannerReminderSettings {
  enabled: boolean;
  /** "HH:MM" */
  morningTime: string;
  /** "HH:MM" */
  eveningTime: string;
}

export interface ReminderSettings {
  water: WaterReminderSettings;
  planner: PlannerReminderSettings;
}

export const APP_SETTINGS_VERSION = 1;

export interface AppSettings {
  version: number;
  reminders: ReminderSettings;
  /** Permission banner-ka haddii qofku xiro */
  permissionBannerDismissed: boolean;
}

export const DEFAULT_SETTINGS: AppSettings = {
  version: APP_SETTINGS_VERSION,
  reminders: {
    water: { enabled: true, intervalHours: 2, startHour: 8, endHour: 22 },
    planner: { enabled: true, morningTime: '07:30', eveningTime: '20:00' },
  },
  permissionBannerDismissed: false,
};

export const DEFAULT_WATER_STATE: WaterState = {
  goalCups: 8,
  perCupMl: 250,
  log: {},
};

export const PRIORITIES: Priority[] = ['high', 'medium', 'low'];
export const CATEGORIES: Category[] = ['work', 'health', 'family', 'study', 'other'];
