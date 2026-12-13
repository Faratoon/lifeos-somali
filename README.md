# 🎯 LifeOS Somali — MVP

> **Qorshe. Biyo. Xasuusinno.** — app-ka nolol maalmeedka ee Soomaalida iyo Bariga Afrika.
> Daily planner, water tracker and gentle reminders — built mobile-first, in Somali & English.

---

## 🇸🇴 Somali

### Waxa ku jira

| Feature | Sharaxaad |
| --- | --- |
| 🎯 **Daily Planner** | Hawlo ku dar (title, priority, time block, category), checkbox + strike-through animation, drag & drop (dnd-kit), progress bar, empty state, maalin kasta oo gaar ah + "Maanta". |
| 💧 **Water Tracker** | Bottle SVG animation (Framer Motion), 8 koob default (2L), yool la beddeli karo (1–24), streak counter, 7-da maalmood chart, xaqiiqo cilmi ah oo maalinle beddelma (WHO / NIH / Harvard / NASEM, source link). |
| 🔔 **Reminders** | Water reminders (interval + waqtiyada), planner reminders (subax/fiid), permission UX jilicsan, in-app fallback banner, service worker + Push API handler oo diyaar. |
| 🌍 **Luqad** | Somali (default) + English toggle — `lib/i18n/dictionary.ts` (type-safe). |
| 📱 **PWA** | `manifest.json`, service worker (offline shell), installable, icons. |
| ♿ **Accessibility** | WCAG AA: focus rings, `aria-*`, keyboard drag & drop, `prefers-reduced-motion`, contrast. |

### Bilow (Getting started)

```bash
# Node 18.17+ (Node 20 recommended)
npm install
npm run dev
# → http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

Scripts:

```bash
npm run dev        # dev server
npm run build      # production build
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
npm run icons      # dib u samee PWA icons (public/icons)
```

### Qaab-dhismeedka (Structure)

```
app/
  layout.tsx                 # root layout (fonts, metadata, PWA)
  providers.tsx              # I18nProvider + service worker registration
  globals.css                # design tokens (sand + lagoon)
  (dashboard)/
    layout.tsx               # header + SettingsProvider + scheduler + banners
    page.tsx                 # Today view (planner + water side by side)
    settings/page.tsx        # notifications, language, data
components/
  layout/                    # AppHeader, Logo
  planner/                   # PlannerCard, TaskList, TaskItem, AddTask, ProgressBar, EmptyTasks
  water/                     # WaterTracker, WaterGlass, StreakCounter, WeekChart, FactCard
  notifications/             # ReminderSettings, PermissionBanner, InAppReminderBanner
  ui/                        # shadcn-style primitives (button, card, input, switch, select…)
lib/
  storage.ts                 # localStorage helpers + sanitizers  ← Supabase kutubta
  notifications.ts           # permission, scheduler, showNotification, web push
  facts.ts                   # hydration facts (source leh)
  water.ts / date.ts / types.ts / utils.ts
  hooks/                     # usePlanner, useWater, useSettings, useTodayKey…
  i18n/                      # dictionary + provider
public/
  manifest.json
  sw.js                      # service worker (cache + push + click)
  icons/
scripts/generate-icons.mjs   # PNG icons (ma u baahna library)
```

### Xasuusinnada — sida ay u shaqeeyaan

1. **Permission** — `PermissionBanner` wuxuu codsadaa oggolaansho *kaliya* marka qofku riixo "Daar xasuusinno" (user gesture). Ma jiro modal qasab ah.
2. **Scheduler** (`lib/notifications.ts`) — wuxuu hubiyaa kasta 30 sekond, iyo marka tab-ku mar kale muuqdo.
   - Water: slots laga bilaabo `startHour` ilaa `endHour`, kasta `intervalHours`.
   - Planner: `morningTime` iyo `eveningTime`.
   - Xasuusin waa la diraa haddii waqtiga la gaaray **60 daqiiqo** gudahood (si aan loo seegin haddii tab-ku xirnaa).
   - Keys la diray waxaa lagu kaydiyaa `lifeos:reminders-fired:v1` (ma jiro duplicate).
3. **Delivery** — `registration.showNotification(...)` haddii permission la hayo; haddii kale `InAppReminderBanner` (fallback).
4. **Xaddidaad muhiim ah** — xasuusinnadan waxay shaqeeyaan **inta app-ku furan yahay** (tab ama PWA). Xasuusinno background ah (app xiran) waxay u baahan yihiin server push — hoos arag.

#### Tijaabo degdeg ah

- Chrome → `chrome://settings/content/notifications` → hubi in localhost allowed yahay.
- Settings page → **Dir xasuusin tijaabo**.
- Ama beddel water interval = 1 saacad, start = saacadda hadda, end = +1 hour, kadib sug tick (30s).

#### iOS

iOS 16.4+ waxay taageertaa Web Push **kaliya** marka app-ka lagu daro Home Screen (standalone). `PermissionBanner` wuxuu muujiyaa tilmaam.

### 🌐 Background push (mustaqbalka — VAPID)

MVP-gan ma haysto backend, laakiin code-ku wuu diyaar yahay:

```bash
npx web-push generate-vapid-keys
```

`.env.local`:

```bash
NEXT_PUBLIC_VAPID_PUBLIC_KEY=BM...
VAPID_PRIVATE_KEY=abc...      # server only — ha gelin client!
```

Kadib:

1. `lib/notifications.ts` → `PUSH_ENABLED = true`.
2. Wac `subscribeToPush()` (tusaale: settings page button).
3. Kaydi subscription-ka server (Supabase table `push_subscriptions`).
4. Server route (Node runtime):

```ts
// app/api/push/route.ts
import webpush from 'web-push';

webpush.setVapidDetails(
  'mailto:you@example.com',
  process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
  process.env.VAPID_PRIVATE_KEY!,
);

export async function POST(request: Request) {
  const { subscription, payload } = await request.json();
  await webpush.sendNotification(subscription, JSON.stringify(payload));
  return Response.json({ ok: true });
}
```

`public/sw.js` horey ayuu u maamulaa `push` iyo `notificationclick`.

**Cron**: Supabase `pg_cron` ama Edge Function oo 15 daqiiqo kasta socda ayaa hubinaysa
"yaa xasuusin u baahan" kadibna wuxuu u diraa push.

### 🗄️ Xogta & Supabase migration

MVP: dhammaan xogta waxay ku taal `localStorage` (keys: `lifeos:tasks:v1`,
`lifeos:water:v1`, `lifeos:settings:v1`, `lifeos:lang:v1`).
`lib/storage.ts` wuxuu leeyahay `readJSON` / `writeJSON` / sanitizers — hal meel oo
mustaqbalka Supabase lagu xiri doono. Sidoo kale comments ku yaal:

- `lib/hooks/usePlanner.ts`
- `lib/hooks/useWater.ts`
- `lib/hooks/useSettings.tsx`
- `lib/notifications.ts`

**Schema tusaale:**

```sql
-- tasks
create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  day_key date not null,
  title text not null check (char_length(title) <= 140),
  priority text not null default 'medium' check (priority in ('high','medium','low')),
  category text not null default 'other'
    check (category in ('work','health','family','study','other')),
  time_block text,
  done boolean not null default false,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  "order" int not null default 0
);
create index tasks_day_idx on public.tasks (user_id, day_key, "order");
alter table public.tasks enable row level security;
create policy "own tasks" on public.tasks
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- water
create table public.water_logs (
  user_id uuid references auth.users(id) on delete cascade,
  day_key date not null,
  cups int not null default 0 check (cups >= 0),
  primary key (user_id, day_key)
);
alter table public.water_logs enable row level security;
create policy "own water" on public.water_logs
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- settings
create table public.user_settings (
  user_id uuid primary key references auth.users(id) on delete cascade,
  water_goal_cups int not null default 8,
  water_per_cup_ml int not null default 250,
  water_reminder_enabled boolean not null default true,
  water_interval_hours int not null default 2,
  water_start_hour int not null default 8,
  water_end_hour int not null default 22,
  planner_reminder_enabled boolean not null default true,
  planner_morning_time text not null default '07:30',
  planner_evening_time text not null default '20:00',
  language text not null default 'so',
  updated_at timestamptz not null default now()
);
alter table public.user_settings enable row level security;
create policy "own settings" on public.user_settings
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
```

Sync-ka wanaagsan: **optimistic UI** (sida hadda) + debounce 500ms + offline queue;
`localStorage` sii hay sidii cache (PWA offline).

### Design & Accessibility

- Palette: **lagoon** (teal) + **sand** (amber) — design tokens CSS variables (`app/globals.css`).
- Fonts: Sora (display) + Inter (body), Google Fonts runtime + system fallback.
- Mobile-first: 1 column → `lg` 2 columns.
- Keyboard: drag & drop waa la samayn karaa (Tab → Space → Arrows → Space).
- `prefers-reduced-motion` wuu joojiyaa animations.

### Xaddidaado (Known limitations)

- Xasuusinno background ah ma shaqeeyaan (server ma jiro).
- Ma jiro auth / multi-device sync (localStorage kaliya).
- Task editing inline ma jiro (tirtir + dib u dar).
- `next/image` lama isticmaalin; icons SVG/PNG fudud.
- Marka aad deploy-gareyso version cusub, beddel `CACHE_VERSION` ee `public/sw.js`
  (tusaale `lifeos-v2`) si clients-ka hore u cusboonaadaan.

### Roadmap

1. Supabase auth + sync (tasks, water, settings).
2. Background push (VAPID + cron).
3. Weekly review, recurring tasks, qibrad (stats).
4. Offline-first conflict resolution.
5. Somali voice input (Web Speech API).

---

## 🇬🇧 English (short)

### What is this?

A production-ready **Next.js 14 MVP** for Somali & East African users: daily planner,
water tracker and gentle reminders. **Somali is the default language**, with an English toggle.

### Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

### Highlights

- **Planner**: add tasks (priority, time block, category), animated completion, dnd-kit
  drag & drop, progress bar, per-day view, beautiful empty state.
- **Water**: animated SVG bottle, customizable goal, streak, 7-day chart, daily hydration
  fact with a real source (WHO, NIH, Harvard, NASEM, USGS, ACSM).
- **Reminders**: water interval reminders + morning/evening planner nudges. Permission
  banner is gentle and only asks on user gesture; in-app fallback when notifications are
  blocked. A complete `push` handler + `subscribeToPush()` are included for a future
  backend (see VAPID section above).
- **PWA**: manifest, service worker (offline shell in production), installable icons.
- **Persistence**: `localStorage`, isolated behind `lib/storage.ts` with sanitizers, so
  Supabase can be plugged in later (SQL + hooks comments included).
- **i18n**: type-safe dictionary (`lib/i18n/dictionary.ts`) — no extra dependency.
- **A11y**: WCAG AA-ish contrast, focus rings, ARIA, keyboard drag & drop, reduced motion.

### Important caveat

Local reminders only fire **while the app is open**. True background push requires VAPID
keys and a server (Supabase Edge Function + `web-push`); the client and service-worker
code is already in place.

When you deploy a new version, bump `CACHE_VERSION` in `public/sw.js` (e.g. `lifeos-v2`)
so returning clients refresh their offline cache.

### Supabase

`lib/storage.ts` is the single persistence seam. Replace `readJSON`/`writeJSON` in
`usePlanner`, `useWater`, `useSettings` with Supabase queries (optimistic updates + RLS on
`user_id = auth.uid()`). The SQL schema above is ready to run.

---

Built with ❤️ for **LifeOS Somali** · Next.js 14 · TypeScript · Tailwind · shadcn-style UI ·
Framer Motion · dnd-kit.
