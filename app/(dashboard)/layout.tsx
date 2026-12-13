'use client';

import { AppHeader } from '@/components/layout/AppHeader';
import { InAppReminderBanner } from '@/components/notifications/InAppReminderBanner';
import { PermissionBanner } from '@/components/notifications/PermissionBanner';
import { useReminderScheduler } from '@/lib/hooks/useReminderScheduler';
import { SettingsProvider, useSettings } from '@/lib/hooks/useSettings';
import { useI18n } from '@/lib/i18n/provider';

/**
 * Dashboard shell — SettingsProvider (hal instance) + scheduler + banners.
 */
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SettingsProvider>
      <DashboardShell>{children}</DashboardShell>
    </SettingsProvider>
  );
}

function DashboardShell({ children }: { children: React.ReactNode }) {
  const { t, lang } = useI18n();
  const { settings, ready } = useSettings();

  // Xasuusinnada local-ka ah (inta app-ku furan yahay)
  useReminderScheduler(settings, lang, ready);

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-card focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:shadow-lift"
      >
        {t.common.skipToContent}
      </a>

      <AppHeader />

      <div className="pt-4">
        <PermissionBanner />
      </div>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <InAppReminderBanner />

      <footer className="border-t border-border/60 py-6">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-1 px-4 text-center text-[11px] text-muted-foreground sm:flex-row sm:px-6 sm:text-left">
          <p className="font-medium">
            {t.app.name} · {t.app.tagline}
          </p>
          <p>{t.app.footerNote}</p>
        </div>
      </footer>
    </div>
  );
}
