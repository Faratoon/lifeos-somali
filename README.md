# 🎯 LifeOS Somali

<div align="center">

<img src="./public/icons/icon-192.png" width="96" height="96" alt="LifeOS Somali icon" />

### **Qorshe. Biyo. Xasuusinno.**
#### *Plan. Hydrate. Remember.*

A modern, mobile-first **life OS** MVP for **Somali & East African** users —
daily planner, water tracker and gentle reminders.
Built with **Next.js 14**, fully bilingual (**Somali** default + **English**), installable as a **PWA**.

<br />

[![Live Demo](https://img.shields.io/badge/▶%20Live%20Demo-lifeos--somali.vercel.app-146258?style=for-the-badge&logo=vercel&logoColor=white)](https://lifeos-somali-yasins-projects-d034f656.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-Faratoon%2Flifeos--somali-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Faratoon/lifeos-somali)

[![Next.js 14](https://img.shields.io/badge/Next.js-14-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![PWA](https://img.shields.io/badge/PWA-installable-146258?style=flat-square&logo=pwa&logoColor=white)](https://web.dev/progressive-web-apps/)
[![A11y](https://img.shields.io/badge/a11y-WCAG%202.1%20AA-219A85?style=flat-square&logo=accessible-icon&logoColor=white)](#-accessibility--tijaabo)
[![License: MIT](https://img.shields.io/badge/License-MIT-D9A25C?style=flat-square)](./LICENSE)

**[🚀 Live Demo](https://lifeos-somali-yasins-projects-d034f656.vercel.app)** ·
**[📦 Source](https://github.com/Faratoon/lifeos-somali)** ·
**[▲ Deploy your own](#-deploy--vercel)** ·
**[🐛 Issues](https://github.com/Faratoon/lifeos-somali/issues)**

</div>

<br />

![LifeOS Somali — desktop dashboard](./docs/screenshots/desktop.png)

---

## 📑 Tusmada / Table of contents

| | |
| --- | --- |
| [✨ Features](#-features) | [🎬 Demo GIFs](#-demo-gifs) |
| [⚡ Install](#-install--rakib) | [📱 PWA](#-install-as-an-app-pwa) |
| [▲ Deploy](#-deploy--vercel) | [🔔 Reminders](#-reminders--xasuusinno) |
| [🌐 Background push](#-background-push-vapid) | [🗄️ Supabase](#-supabase-mustaqbalka) |
| [🧱 Stack & structure](#-tech-stack) | [♿ Accessibility](#-accessibility--tijaabo) |
| [🗺️ Roadmap](#-roadmap) | [📄 License](#-license) |

---

## ✨ Features

| | Feature | Waxa uu qabtaa |
| :--: | --- | --- |
| 🎯 | **Daily Planner** · *Qorshaha maalinta* | Hawlo ku dar (title, priority, time block, category), checkbox + strike-through animation, **drag & drop** (dnd-kit), progress bar, maalin kasta (prev/next + "Maanta"), empty state quruxsan. |
| 💧 | **Water Tracker** · *Biyo cabista* | Bottle SVG animation (Framer Motion), 8 koob default (2 L), yool 1–24, **streak**, 7-day mini chart, xaqiiqo cilmi ah oo **maalinle beddelma** (WHO / NIH / Harvard / NASEM) oo source link leh. |
| 🔔 | **Reminders** · *Xasuusinno* | Water reminders (interval 1–4 h + waqtiyada), planner reminders (subax/fiid), permission UX jilicsan, **in-app fallback** banner, service worker + Push API handler. |
| 🌍 | **Bilingual** · *Laba luqad* | Soomaali (default) + English, type-safe dictionary — beddel hal riix. |
| 📱 | **PWA** | Manifest, service worker (offline shell), icons, installable on Android/iOS/desktop. |
| 🔒 | **Private by default** | Xogtaadu waxay ku hartaa qalabkaaga (`localStorage`). Ma jiro server, ma jiro tracking. |
| ♿ | **Accessible** | WCAG 2.1 AA — focus rings, ARIA, keyboard drag & drop, `prefers-reduced-motion`. |

---

## 🎬 Demo GIFs

<table>
  <tr>
    <td width="50%">
      <b>🎯 Planner — dhammaystir & kala hormari</b><br />
      <img src="./docs/gifs/planner.gif" width="480" alt="Marking tasks done and dragging to reorder" />
    </td>
    <td width="50%">
      <b>➕ Hawl cusub ku dar</b><br />
      <img src="./docs/gifs/addtask.gif" width="480" alt="Adding a new task with priority, category and time" />
    </td>
  </tr>
  <tr>
    <td width="50%">
      <b>💧 Biyo cab — yool & streak</b><br />
      <img src="./docs/gifs/water.gif" width="380" alt="Filling the water bottle and reaching the daily goal" />
    </td>
    <td width="50%">
      <b>🌍 Soomaali ⇄ English</b><br />
      <img src="./docs/gifs/language.gif" width="480" alt="Toggling the app between Somali and English" />
    </td>
  </tr>
  <tr>
    <td width="50%">
      <b>📱 Mobile-first</b><br />
      <img src="./docs/gifs/mobile.gif" width="260" alt="Mobile view: planner, water tracker and history" />
    </td>
    <td width="50%" valign="top">
      <b>⚙️ Settings</b><br />
      <img src="./docs/screenshots/settings.png" width="260" alt="Reminder settings: water interval, morning/evening times" />
    </td>
  </tr>
</table>

---

## ⚡ Install / Rakib

**Shuruudaha:** Node.js **18.17+** (Node 20 recommended) · npm 9+.

```bash
# 1. Soo dejiso / clone
git clone https://github.com/Faratoon/lifeos-somali.git
cd lifeos-somali

# 2. Rakib dependencies
npm install

# 3. Bilow dev server
npm run dev
```

Fur **[http://localhost:3000](http://localhost:3000)** — waa diyaar. ✅

<details>
<summary><b>Scripts oo dhan (click)</b></summary>

```bash
npm run dev        # dev server (hot reload)
npm run build      # production build
npm start          # production server
npm run lint       # ESLint
npm run typecheck  # TypeScript (tsc --noEmit)
npm run icons      # dib u samee PWA icons (public/icons)
```

</details>

> **Ma u baahan auth, database ama API key.** MVP-gan wuxuu ku shaqeeyaa `localStorage` kaliya.
> Xasuusinnada local-ka ah waxay shaqeeyaan marka app-ku furan yahay — background push
> waxay u baahan tahay server ([hoos arag](#-background-push-vapid)).

### 📱 Install as an app (PWA)

| Platform | Sida loo rakibo |
| --- | --- |
| **Android / Chrome** | Menu (⋮) → **Install app** / **Add to Home screen** |
| **iPhone / Safari** | Share → **Add to Home Screen**, kadib fur app-ka (iOS 16.4+ wuxuu taageeraa push) |
| **Desktop Chrome / Edge** | Icon-ka **install** ee address bar-ka |

---

## ▲ Deploy / Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Faratoon/lifeos-somali)

**Hal riix (one click):** button-ka kore → Vercel wuu soo dajinayaa repo-ga oo si otomaatig ah u deploy-gareynayaa.

**CLI:**

```bash
npm i -g vercel
vercel --prod
```

**Manual:**

1. Fur [vercel.com/new](https://vercel.com/new)
2. Import **`Faratoon/lifeos-somali`**
3. Framework: **Next.js** (auto-detected) → **Deploy**

> Production: **[lifeos-somali-yasins-projects-d034f656.vercel.app](https://lifeos-somali-yasins-projects-d034f656.vercel.app)**
> · Dashboard: [vercel.com/yasins-projects-d034f656/lifeos-somali](https://vercel.com/yasins-projects-d034f656/lifeos-somali)

---

## 🔔 Reminders / Xasuusinno

1. **Permission** — `PermissionBanner` wuxuu codsadaa oggolaansho *kaliya* marka qofku riixo
   "Daar xasuusinno" (user gesture). Ma jiro modal qasab ah.
2. **Scheduler** — [`lib/notifications.ts`](./lib/notifications.ts) wuxuu hubiyaa kasta **30 s**,
   iyo marka tab-ku mar kale muuqdo.
   - Water: slots laga bilaabo `startHour` ilaa `endHour`, kasta `intervalHours`.
   - Planner: `morningTime` + `eveningTime`.
   - Xasuusin waa la diraa haddii waqtiga la gaaray **60 daqiiqo** gudahood.
   - Keys la diray waxaa lagu kaydiyaa `lifeos:reminders-fired:v1` → **ma jiro duplicate**.
3. **Delivery** — `registration.showNotification(...)` haddii permission la hayo;
   haddii kale banner gudaha app-ka (`InAppReminderBanner`).

> ⚠️ **Xaddidaad:** xasuusinnadan waxay shaqeeyaan **inta app-ku furan yahay** (tab ama PWA).
> Xasuusinno background ah (app xiran) waxay u baahan yihiin server push — hoos.

**Tijaabo degdeg ah:** Settings → **Dir xasuusin tijaabo**.

---

## 🌐 Background push (VAPID)

Code-ku wuu diyaar yahay (`subscribeToPush`, `push` handler in [`public/sw.js`](./public/sw.js)).

```bash
npx web-push generate-vapid-keys
```

`.env.local`:

```bash
NEXT_PUBLIC_VAPID_PUBLIC_KEY=BM...
VAPID_PRIVATE_KEY=abc...      # server only — ha gelin client!
```

Kadib:

1. [`lib/notifications.ts`](./lib/notifications.ts) → `PUSH_ENABLED = true`
2. Wac `subscribeToPush()` (tusaale: settings page button)
3. Kaydi subscription-ka server (Supabase table `push_subscriptions`)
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

**Cron:** Supabase `pg_cron` ama Edge Function oo 15 daqiiqo kasta socda ayaa hubinaysa
"yaa xasuusin u baahan" kadibna wuxuu u diraa push.

---

## 🗄️ Supabase (mustaqbalka)

MVP: dhammaan xogta waxay ku taal `localStorage` — keys:
`lifeos:tasks:v1`, `lifeos:water:v1`, `lifeos:settings:v1`, `lifeos:lang:v1`.

Hal meel oo Supabase lagu xiri doono: **[`lib/storage.ts`](./lib/storage.ts)**
(`readJSON` / `writeJSON` / sanitizers). Comments ku yaal sidoo kale:

[`usePlanner.ts`](./lib/hooks/usePlanner.ts) ·
[`useWater.ts`](./lib/hooks/useWater.ts) ·
[`useSettings.tsx`](./lib/hooks/useSettings.tsx) ·
[`notifications.ts`](./lib/notifications.ts)

<details>
<summary><b>SQL schema + RLS (click to expand)</b></summary>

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

</details>

Sync-ka wanaagsan: **optimistic UI** (sida hadda) + debounce 500 ms + offline queue;
`localStorage` sii hay sidii cache (PWA offline).

---

## 🧱 Tech stack

| Layer | Choice |
| --- | --- |
| Framework | **Next.js 14** (App Router) + React 18 |
| Language | **TypeScript** (strict) |
| Styling | **Tailwind CSS** + shadcn-style primitives (Radix Switch/Label/Slot) |
| Motion | **Framer Motion** (bottle, strike-through, banners) |
| Drag & drop | **dnd-kit** (pointer + keyboard sensors) |
| Icons | **lucide-react** |
| i18n | Custom, **type-safe** dictionary — [`lib/i18n`](./lib/i18n) |
| Storage | `localStorage` + sanitizers — [`lib/storage.ts`](./lib/storage.ts) |
| PWA | `manifest.json` + hand-written service worker |

<details>
<summary><b>📁 Project structure (click)</b></summary>

```
app/
  layout.tsx                 # root layout (fonts, metadata, OG, PWA)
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
  ui/                        # button, card, input, switch, select, badge, progress, label
lib/
  storage.ts                 # localStorage + sanitizers  ← Supabase seam
  notifications.ts           # permission, scheduler, web push
  facts.ts                   # 16 hydration facts (sourced)
  water.ts / date.ts / types.ts / utils.ts
  hooks/                     # usePlanner, useWater, useSettings, useTodayKey, …
  i18n/                      # dictionary + provider
public/
  manifest.json · sw.js · icons/ · og.png
docs/
  gifs/ · screenshots/       # README media
```

</details>

---

## ♿ Accessibility & tijaabo

- **axe-core:** `0 violations` (WCAG 2.1 A/AA) on **Home** + **Settings**.
- Keyboard drag & drop (Tab → Space → Arrows → Space), `aria-live` progress, focus rings,
  `prefers-reduced-motion` support.
- **Playwright** (mobile 390 px + desktop): **32/32** checks — add/toggle/drag/delete,
  water, persistence, i18n, day navigation, settings, service worker, manifest, reminders.
  Extra **7/7**: keyboard DnD, SW `showNotification`, duplicate prevention.
- `next build` ✅ · `tsc --noEmit` ✅ · ESLint ✅

---

## 🗺️ Roadmap

- [ ] Supabase auth + multi-device sync
- [ ] Background push (VAPID + cron)
- [ ] Recurring tasks & weekly review
- [ ] Inline task editing
- [ ] Somali voice input (Web Speech API)
- [ ] More facts + offline fact pack

---

## 📚 Credits

Hydration facts sourced from **[WHO](https://www.who.int)** · **[NIH](https://www.nih.gov)** ·
**[Harvard Health](https://www.health.harvard.edu)** ·
**[National Academies](https://www.nationalacademies.org)** ·
**[USGS](https://www.usgs.gov)** · **[ACSM](https://www.acsm.org)**.

Built with ❤️ for Somali & East African users.

---

## 📄 License

**[MIT](./LICENSE)** © 2026 [Faratoon](https://github.com/Faratoon)

<div align="center">
<br />
<b>Haddii aad jeceshahay mashruucan, ⭐ dhammee repo-ga!</b><br /><br />
<a href="https://lifeos-somali-yasins-projects-d034f656.vercel.app">Live</a> ·
<a href="https://github.com/Faratoon/lifeos-somali">GitHub</a> ·
<a href="https://github.com/Faratoon/lifeos-somali/issues">Issues</a>
</div>
