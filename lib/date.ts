/**
 * Taariikhda (date helpers) — dhammaan "maalin" waxay ku salaysan tahay
 * waqtiga maxalliga ah (local time), ma aha UTC, si qofka maalintiisa saxda ah
 * loo arko.
 */

export const MS_PER_DAY = 86_400_000;

/** Date -> "YYYY-MM-DD" (local) */
export function toDayKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** "YYYY-MM-DD" -> Date (local midnight) */
export function fromDayKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1);
}

export function todayKey(): string {
  return toDayKey(new Date());
}

export function addDaysToKey(key: string, days: number): string {
  const date = fromDayKey(key);
  date.setDate(date.getDate() + days);
  return toDayKey(date);
}

export function daysBetween(a: string, b: string): number {
  return Math.round((fromDayKey(b).getTime() - fromDayKey(a).getTime()) / MS_PER_DAY);
}

export function isToday(key: string): boolean {
  return key === todayKey();
}

export function isValidDayKey(key: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(key) && !Number.isNaN(fromDayKey(key).getTime());
}

/** Toddobaadka: 7 maalmood oo ugu dambeeyay (oo maanta ku jirto) */
export function lastNDays(n: number, endKey = todayKey()): string[] {
  return Array.from({ length: n }, (_, i) => addDaysToKey(endKey, i - (n - 1)));
}

function intlLocale(lang: string): string {
  return lang === 'so' ? 'so-SO' : 'en-GB';
}

/*
 * Somali CLDR data way kala duwan tahay browser-yada (Chromium qaar ayaa
 * "M12 13" soo saara). Sidaas darteed waxaan isticmaalnaa liis hoose
 * si maalinta Soomaaligu walba si sax ah u muuqato.
 */
const SO_WEEKDAYS = ['Axad', 'Isniin', 'Talaado', 'Arbaco', 'Khamiis', 'Jimco', 'Sabti'];
const SO_WEEKDAYS_SHORT = ['Ax', 'Isn', 'Tal', 'Arb', 'Kha', 'Jim', 'Sab'];
const SO_MONTHS = [
  'Jannaayo',
  'Febraayo',
  'Maarso',
  'Abriil',
  'Maajo',
  'Juun',
  'Luulyo',
  'Agoosto',
  'Sebteembar',
  'Oktoobar',
  'Noofambar',
  'Diseembar',
];

const EN_WEEKDAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const EN_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/** "Ax, 12 Febraayo" — maalinta buuxda */
export function formatFullDate(key: string, lang: string): string {
  const date = fromDayKey(key);
  if (lang === 'so') {
    return `${SO_WEEKDAYS_SHORT[date.getDay()]}, ${date.getDate()} ${SO_MONTHS[date.getMonth()]}`;
  }
  try {
    return new Intl.DateTimeFormat(intlLocale(lang), {
      weekday: 'short',
      day: 'numeric',
      month: 'long',
    }).format(date);
  } catch {
    return `${EN_WEEKDAYS_SHORT[date.getDay()]}, ${date.getDate()} ${EN_MONTHS[date.getMonth()]}`;
  }
}

/** Gaaban: "Ax" (Somali) / "Mon" (English) */
export function formatWeekdayShort(key: string, lang: string): string {
  const date = fromDayKey(key);
  if (lang === 'so') return SO_WEEKDAYS_SHORT[date.getDay()];
  try {
    return new Intl.DateTimeFormat(intlLocale(lang), { weekday: 'short' }).format(date);
  } catch {
    return EN_WEEKDAYS_SHORT[date.getDay()];
  }
}

/** Maalinta buuxda: "Sabti" / "Saturday" */
export function formatWeekdayLong(key: string, lang: string): string {
  const date = fromDayKey(key);
  if (lang === 'so') return SO_WEEKDAYS[date.getDay()];
  try {
    return new Intl.DateTimeFormat(intlLocale(lang), { weekday: 'long' }).format(date);
  } catch {
    return EN_WEEKDAYS_SHORT[date.getDay()];
  }
}

/** "14:30" -> "2:30 PM"? Maya — 24h format ayaan isticmaalnaa (cad). */
export function normalizeTime(value: string): string {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value.trim());
  if (!match) return '';
  const h = Math.min(23, Math.max(0, Number(match[1])));
  const m = Math.min(59, Math.max(0, Number(match[2])));
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

/** "14:30" -> "2:30 PM" marka luqaddu Ingiriis tahay, haddii kale 14:30 */
export function formatTime(value: string, lang: string): string {
  const normalized = normalizeTime(value);
  if (!normalized) return '';
  const [h, m] = normalized.split(':').map(Number);
  if (lang === 'so') return normalized;
  const suffix = h < 12 ? 'AM' : 'PM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, '0')} ${suffix}`;
}

/** Maanta / Shalay / Berri / taariikh buuxda */
export function formatRelativeDay(key: string, lang: string): string {
  const diff = daysBetween(todayKey(), key);
  const so = lang === 'so';
  if (diff === 0) return so ? 'Maanta' : 'Today';
  if (diff === -1) return so ? 'Shalay' : 'Yesterday';
  if (diff === 1) return so ? 'Berri' : 'Tomorrow';
  return formatFullDate(key, lang);
}

export function minutesOfDay(date = new Date()): number {
  return date.getHours() * 60 + date.getMinutes();
}

export function parseTimeToMinutes(value: string): number {
  const normalized = normalizeTime(value);
  if (!normalized) return -1;
  const [h, m] = normalized.split(':').map(Number);
  return h * 60 + m;
}
