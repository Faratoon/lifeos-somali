'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CalendarCheck, Settings2 } from 'lucide-react';
import { Logo } from '@/components/layout/Logo';
import { useI18n } from '@/lib/i18n/provider';
import { cn } from '@/lib/utils';

/**
 * Header: logo, navigation (Today / Settings), language toggle.
 * Sticky + blur — mobile-first.
 */
export function AppHeader() {
  const { t, lang, toggleLang } = useI18n();
  const pathname = usePathname();

  const links = [
    { href: '/', label: t.nav.today, icon: CalendarCheck, active: pathname === '/' },
    {
      href: '/settings',
      label: t.nav.settings,
      icon: Settings2,
      active: pathname?.startsWith('/settings') ?? false,
    },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-lg"
        >
          <Logo />
          <span className="flex flex-col leading-none">
            <span className="font-display text-[15px] font-bold tracking-tight">LifeOS</span>
            <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Somali
            </span>
          </span>
        </Link>

        <nav className="flex items-center gap-1" aria-label={t.app.name}>
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-label={link.label}
                aria-current={link.active ? 'page' : undefined}
                className={cn(
                  'flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium transition-colors',
                  link.active
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
                <span className="hidden sm:inline">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={toggleLang}
          className="flex h-9 min-w-11 items-center justify-center rounded-full border border-border bg-card px-2.5 text-xs font-bold tracking-wide text-foreground shadow-sm transition-colors hover:bg-muted"
          aria-label={`${lang === 'so' ? 'EN' : 'SO'} — ${t.common.language}`}
          title={`${t.common.language}: ${lang === 'so' ? t.common.english : t.common.somali}`}
        >
          {lang === 'so' ? 'EN' : 'SO'}
        </button>
      </div>
    </header>
  );
}
