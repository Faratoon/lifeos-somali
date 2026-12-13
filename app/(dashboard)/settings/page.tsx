'use client';

import Link from 'next/link';
import { ArrowLeft, Check, Database, Info, Languages, Trash2 } from 'lucide-react';
import { ReminderSettings } from '@/components/notifications/ReminderSettings';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useI18n } from '@/lib/i18n/provider';
import { clearAppData } from '@/lib/storage';
import { cn } from '@/lib/utils';

const APP_VERSION = '0.1.0';

/**
 * Settings page — xasuusinno, luqad, xogta.
 */
export default function SettingsPage() {
  const { t, lang, setLang } = useI18n();

  const handleReset = () => {
    if (!window.confirm(t.settings.dataResetConfirm)) return;
    clearAppData();
    window.location.href = '/';
  };

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-10 pt-5 sm:px-6 lg:pt-8">
      <header className="mb-5 sm:mb-6">
        <Link
          href="/"
          className="mb-4 inline-flex items-center gap-1.5 rounded-full py-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          {t.settings.backToApp}
        </Link>

        <h1 className="text-2xl font-bold sm:text-3xl">{t.settings.title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{t.settings.subtitle}</p>
      </header>

      <div className="space-y-4 sm:space-y-6">
        {/* Luqad */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Languages className="size-4" aria-hidden="true" />
              </span>
              {t.settings.languageTitle}
            </CardTitle>
            <CardDescription>{t.settings.languageBody}</CardDescription>
          </CardHeader>
          <CardContent>
            <div
              className="grid grid-cols-2 gap-2"
              role="group"
              aria-label={t.common.language}
            >
              {(['so', 'en'] as const).map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={active}
                    className={cn(
                      'flex items-center justify-between rounded-xl border px-3.5 py-3 text-sm font-semibold transition-colors',
                      active
                        ? 'border-primary bg-primary/5 text-primary'
                        : 'border-border bg-card text-foreground hover:bg-muted',
                    )}
                  >
                    {code === 'so' ? t.common.somali : t.common.english}
                    {active ? <Check className="size-4" aria-hidden="true" /> : null}
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Xasuusinno */}
        <ReminderSettings />

        {/* Xogta */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <span className="flex size-8 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                <Database className="size-4" aria-hidden="true" />
              </span>
              {t.settings.dataTitle}
            </CardTitle>
            <CardDescription>{t.settings.dataBody}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="destructive" size="sm" onClick={handleReset}>
              <Trash2 className="size-4" aria-hidden="true" />
              {t.settings.dataReset}
            </Button>
          </CardContent>
        </Card>

        {/* Ku saabsan */}
        <Card className="bg-muted/30">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <span className="flex size-8 items-center justify-center rounded-lg bg-card text-muted-foreground shadow-sm">
                <Info className="size-4" aria-hidden="true" />
              </span>
              {t.settings.aboutTitle}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t.settings.aboutBody}
            </p>
            <p className="text-xs text-muted-foreground">
              {t.settings.version}: <span className="tabular-nums">{APP_VERSION}</span>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
