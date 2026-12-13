'use client';

/**
 * Notifications & reminders
 * ─────────────────────────
 * 1) Permission UX (ma aha mid xun / not aggressive)  → PermissionBanner
 * 2) Local scheduler (app-ku furan yahay)             → startReminderScheduler
 * 3) Service worker notifications                     → public/sw.js
 * 4) Web Push (Push API + VAPID)                      → subscribeToPush (hoos)
 *
 * NOTE (mustaqbalka / Supabase):
 * Xasuusinno background ah (app xiran) waxay u baahan yihiin server.
 * Fiiri README "Background push" — halkaas waxaa ku qoran tusaale
 * Supabase Edge Function ah oo `web-push` isticmaalaya.
 */

import {
  minutesOfDay,
  normalizeTime,
  parseTimeToMinutes,
  toDayKey,
} from '@/lib/date';
import { KEYS, readJSON, writeJSON } from '@/lib/storage';
import type { AppSettings, Lang } from '@/lib/types';

export const SW_PATH = '/sw.js';
export const REMINDER_EVENT = 'lifeos:reminder';
const ICON_192 = '/icons/icon-192.png';
const ICON_512 = '/icons/icon-512.png';
/** Inta daqiiqo ee xasuusin "qaldan" la aqbali karo (hadday tab-ku xirnaa). */
const DUE_WINDOW_MINUTES = 60;
const TICK_MS = 30_000;

/* ───────────────────────────── Support & permission ───────────────────────── */

export type NotificationSupport = 'supported' | 'insecure' | 'unsupported';

export function getNotificationSupport(): NotificationSupport {
  if (typeof window === 'undefined') return 'unsupported';
  if (!('Notification' in window)) return 'unsupported';
  if (!window.isSecureContext) return 'insecure';
  return 'supported';
}

export function getNotificationPermission(): NotificationPermission | 'unsupported' {
  if (getNotificationSupport() !== 'supported') return 'unsupported';
  return Notification.permission;
}

/** Codso permission — waa in laga wacaa click (user gesture). */
export async function requestNotificationPermission(): Promise<
  NotificationPermission | 'unsupported'
> {
  if (getNotificationSupport() !== 'supported') return 'unsupported';
  try {
    return await Notification.requestPermission();
  } catch {
    return 'denied';
  }
}

/* ─────────────────────────────────── Payloads ─────────────────────────────── */

export type ReminderKind = 'water' | 'planner-morning' | 'planner-evening' | 'test';

export interface ReminderPayload {
  id: string;
  kind: ReminderKind;
  title: string;
  body: string;
  tag: string;
}

const COPY = {
  water: {
    so: {
      title: 'Koob biyo ah cab 💧',
      bodies: [
        'Waad sameyn kartaa! Koob biyo ah cab 😊',
        'Jirkaaga ayaa kaa mahadcelinaya — biyo cab.',
        'Nasasho yar: biyo cab, kadibna sii wad.',
      ],
    },
    en: {
      title: 'Have a glass of water 💧',
      bodies: [
        'You’ve got this! Take a sip 😊',
        'Your body will thank you — hydrate.',
        'Tiny pause: drink some water, then carry on.',
      ],
    },
  },
  'planner-morning': {
    so: {
      title: 'Qorshahaaga eeg ☀️',
      bodies: ['Maalin cusub, fursad cusub. Hal daqiiqo qorshaha maanta eeg.'],
    },
    en: {
      title: 'Check your plan ☀️',
      bodies: ['New day, fresh start. Take a minute to look at today’s plan.'],
    },
  },
  'planner-evening': {
    so: {
      title: 'Hawlahaaga dhammaystir 🌙',
      bodies: ['Maanta waad sameysay wax badan. Eeg waxa hadhay oo dhammeystir.'],
    },
    en: {
      title: 'Close the loop 🌙',
      bodies: ['You did a lot today. Check what’s left and finish strong.'],
    },
  },
  test: {
    so: {
      title: 'LifeOS Somali 🔔',
      bodies: ['Xasuusinnadu way shaqeeyaan. Waad sameyn kartaa!'],
    },
    en: {
      title: 'LifeOS Somali 🔔',
      bodies: ['Notifications are working. You’ve got this!'],
    },
  },
} as const;

export function buildReminder(
  kind: ReminderKind,
  lang: Lang,
  variant = Math.floor(Math.random() * 3),
): ReminderPayload {
  const copy = COPY[kind][lang];
  const bodies = copy.bodies as readonly string[];
  const body = bodies[variant % bodies.length];
  return {
    id: `${kind}:${Date.now()}`,
    kind,
    title: copy.title,
    body,
    tag: `lifeos-${kind}`,
  };
}

/* ──────────────────────────── Service worker + show ───────────────────────── */

let registrationPromise: Promise<ServiceWorkerRegistration | null> | null = null;

export function registerServiceWorker(): Promise<ServiceWorkerRegistration | null> {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    return Promise.resolve(null);
  }
  if (!registrationPromise) {
    registrationPromise = navigator.serviceWorker
      .register(SW_PATH, { scope: '/' })
      .then((registration) => registration)
      .catch((error) => {
        console.warn('[LifeOS] Service worker registration failed:', error);
        return null;
      });
  }
  return registrationPromise;
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T | null> {
  return Promise.race([
    promise,
    new Promise<null>((resolve) => setTimeout(() => resolve(null), ms)),
  ]);
}

async function getReadyRegistration(): Promise<ServiceWorkerRegistration | null> {
  const registration = await registerServiceWorker();
  if (!registration) return null;
  if (registration.active) return registration;
  return withTimeout(navigator.serviceWorker.ready, 4000);
}

/**
 * Muuji notification. Haddii permission maqan tahay / browser taageeri waayo,
 * waxaan ku noqonaynaa 'in-app' (banner gudaha app-ka).
 */
export async function showLocalNotification(
  payload: ReminderPayload,
  lang: Lang,
): Promise<'system' | 'in-app'> {
  const support = getNotificationSupport();
  if (support === 'supported' && Notification.permission === 'granted') {
    const options: NotificationOptions = {
      body: payload.body,
      icon: ICON_192,
      badge: ICON_192,
      tag: payload.tag,
      lang,
      data: { url: '/', kind: payload.kind },
    };

    try {
      const registration = await getReadyRegistration();
      if (registration) {
        await registration.showNotification(payload.title, options);
        return 'system';
      }
      // Fallback: notification toos ah (desktop browsers qaar).
      new Notification(payload.title, options);
      return 'system';
    } catch (error) {
      console.warn('[LifeOS] Could not show notification:', error);
    }
  }
  return 'in-app';
}

/** Dir xasuusin tijaabo ah (settings page). */
export async function sendTestNotification(lang: Lang): Promise<'system' | 'in-app'> {
  return showLocalNotification(buildReminder('test', lang), lang);
}

/* ─────────────────────────────── Scheduler ────────────────────────────────── */

interface FiredLog {
  [key: string]: number;
}

export interface ReminderSchedulerOptions {
  getSettings: () => AppSettings;
  getLang: () => Lang;
  /** Fallback: banner gudaha app-ka. */
  onInApp?: (payload: ReminderPayload) => void;
}

interface DueReminder {
  key: string;
  kind: Exclude<ReminderKind, 'test'>;
}

/** Xasuusinta biyaha ee hadda "due" ah (window 60 min). */
function getDueWaterReminders(settings: AppSettings, now: Date): DueReminder[] {
  const { enabled, intervalHours, startHour, endHour } = settings.reminders.water;
  if (!enabled) return [];

  const nowMinutes = minutesOfDay(now);
  const dayKey = toDayKey(now);
  const step = Math.max(1, intervalHours) * 60;
  const start = startHour * 60;
  const end = Math.min(24 * 60, endHour * 60);
  const due: DueReminder[] = [];

  for (let slot = start; slot < end; slot += step) {
    const delta = nowMinutes - slot;
    if (delta >= 0 && delta <= DUE_WINDOW_MINUTES) {
      due.push({ key: `water:${dayKey}:${slot}`, kind: 'water' });
    }
  }
  return due;
}

function getDuePlannerReminders(settings: AppSettings, now: Date): DueReminder[] {
  const { enabled, morningTime, eveningTime } = settings.reminders.planner;
  if (!enabled) return [];

  const dayKey = toDayKey(now);
  const nowMinutes = minutesOfDay(now);
  const due: DueReminder[] = [];

  const checks: Array<{ time: string; kind: DueReminder['kind']; label: string }> = [
    { time: morningTime, kind: 'planner-morning', label: 'morning' },
    { time: eveningTime, kind: 'planner-evening', label: 'evening' },
  ];

  for (const check of checks) {
    const target = parseTimeToMinutes(check.time);
    if (target < 0) continue;
    const delta = nowMinutes - target;
    if (delta >= 0 && delta <= DUE_WINDOW_MINUTES) {
      due.push({ key: `planner:${dayKey}:${check.label}`, kind: check.kind });
    }
  }
  return due;
}

/**
 * Bilow scheduler-ka. Wuu shaqeeyaa inta app-ku furan yahay.
 * Wuxuu dhawaaqaa: mount, kasta 30s, iyo marka tab-ku mar kale muuqdo.
 *
 * @returns cleanup function
 */
export function startReminderScheduler(options: ReminderSchedulerOptions): () => void {
  if (typeof window === 'undefined') return () => {};

  let stopped = false;
  let timer: ReturnType<typeof setInterval> | null = null;
  let lastDayKey = toDayKey(new Date());
  const fired: FiredLog = readJSON<FiredLog>(KEYS.reminderLog, {});

  const prune = (nowMs: number) => {
    const cutoff = nowMs - 3 * 24 * 60 * 60 * 1000;
    for (const key of Object.keys(fired)) {
      if (fired[key] < cutoff) delete fired[key];
    }
  };

  const fire = async (reminder: DueReminder) => {
    if (fired[reminder.key]) return;
    fired[reminder.key] = Date.now();
    writeJSON(KEYS.reminderLog, fired);

    const lang = options.getLang();
    const payload = buildReminder(reminder.kind, lang);
    const mode = await showLocalNotification(payload, lang);
    if (mode === 'in-app') {
      if (options.onInApp) options.onInApp(payload);
      else dispatchInAppReminder(payload);
    }
  };

  const tick = async () => {
    if (stopped) return;
    const now = new Date();
    const currentDayKey = toDayKey(now);
    if (currentDayKey !== lastDayKey) {
      lastDayKey = currentDayKey;
      prune(now.getTime());
    }

    try {
      const settings = options.getSettings();
      const due = [
        ...getDuePlannerReminders(settings, now),
        ...getDueWaterReminders(settings, now),
      ];
      // Hal xasuusin keliya tick kasta — si aan laba banner ah isku mar u soo bixin.
      const next = due[0];
      if (next) await fire(next);
    } catch (error) {
      console.warn('[LifeOS] Reminder tick failed:', error);
    }
  };

  void tick();
  timer = setInterval(() => void tick(), TICK_MS);

  const onVisibilityChange = () => {
    if (document.visibilityState === 'visible') void tick();
  };
  document.addEventListener('visibilitychange', onVisibilityChange);

  return () => {
    stopped = true;
    if (timer) clearInterval(timer);
    document.removeEventListener('visibilitychange', onVisibilityChange);
  };
}

/** Banner gudaha app-ka (fallback) — component ayaa dhageysta. */
export function dispatchInAppReminder(payload: ReminderPayload): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent<ReminderPayload>(REMINDER_EVENT, { detail: payload }));
}

/* ─────────────────────────────── Next reminder ────────────────────────────── */

/**
 * Xasuusinta xigta ee biyaha ("HH:MM") — settings page ayaa muujisa.
 */
export function getNextWaterReminderTime(
  settings: AppSettings,
  now: Date = new Date(),
): string | null {
  const { enabled, intervalHours, startHour, endHour } = settings.reminders.water;
  if (!enabled) return null;

  const nowMinutes = minutesOfDay(now);
  const step = Math.max(1, intervalHours) * 60;
  const start = startHour * 60;
  const end = Math.min(24 * 60, endHour * 60);

  for (let slot = start; slot < end; slot += step) {
    if (slot > nowMinutes) {
      return `${String(Math.floor(slot / 60)).padStart(2, '0')}:${String(slot % 60).padStart(2, '0')}`;
    }
  }
  // Maanta waxba kama hadhin — berri ayaa laga bilaabayaa.
  return normalizeTime(`${String(startHour).padStart(2, '0')}:00`);
}

/* ───────────────────────────────── Web Push ───────────────────────────────── */

/**
 * Web Push wuxuu u baahan yahay:
 *   1) VAPID keys (https://vapidkeys.com/ ama `npx web-push generate-vapid-keys`)
 *   2) `.env.local`:
 *        NEXT_PUBLIC_VAPID_PUBLIC_KEY=...
 *        VAPID_PRIVATE_KEY=...            (server only!)
 *   3) Server route oo push dirta (fiiri README).
 *
 * MVP: waa diyaar, laakiin `PUSH_ENABLED` waa false — sababtoo ah backend ma jiro.
 * Marka Supabase/server la daro, beddel `PUSH_ENABLED = true` oo kaydi subscription-ka.
 */
export const PUSH_ENABLED = false;
const VAPID_PUBLIC_KEY = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY ?? '';

export function isPushSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'serviceWorker' in navigator &&
    'PushManager' in window &&
    window.isSecureContext
  );
}

/** base64url -> Uint8Array (VAPID public key). */
export function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  const output = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; i += 1) output[i] = rawData.charCodeAt(i);
  return output;
}

export async function subscribeToPush(): Promise<PushSubscription | null> {
  if (!PUSH_ENABLED || !VAPID_PUBLIC_KEY) {
    console.info('[LifeOS] Push disabled — set PUSH_ENABLED + NEXT_PUBLIC_VAPID_PUBLIC_KEY.');
    return null;
  }
  if (!isPushSupported()) return null;

  const registration = await getReadyRegistration();
  if (!registration) return null;

  const existing = await registration.pushManager.getSubscription();
  if (existing) return existing;

  try {
    const subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY) as BufferSource,
    });

    // TODO (Supabase): kaydi subscription-ka
    //   await supabase.from('push_subscriptions').insert({
    //     user_id: user.id,
    //     endpoint: subscription.endpoint,
    //     p256dh: ..., auth: ...
    //   });
    return subscription;
  } catch (error) {
    console.warn('[LifeOS] Push subscribe failed:', error);
    return null;
  }
}

export async function unsubscribeFromPush(): Promise<void> {
  if (!isPushSupported()) return;
  const registration = await navigator.serviceWorker.getRegistration();
  const subscription = await registration?.pushManager.getSubscription();
  await subscription?.unsubscribe();
}
