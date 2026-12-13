'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { BellRing, ShieldCheck, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNotificationPermission } from '@/lib/hooks/useNotificationPermission';
import { useSettings } from '@/lib/hooks/useSettings';
import { useI18n } from '@/lib/i18n/provider';

/**
 * Permission request UX — jilicsan, mid aan ku qasbin.
 * Wuxuu kaliya soo baxaa marka permission-ku "default" yahay.
 * Haddii la diido ama browser taageeri waayo → fallback info.
 */
export function PermissionBanner() {
  const { t } = useI18n();
  const pathname = usePathname();
  const { settings, ready, dismissPermissionBanner } = useSettings();
  const { support, permission, request } = useNotificationPermission();
  const [isIos, setIsIos] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [justGranted, setJustGranted] = useState(false);

  useEffect(() => {
    const ua = navigator.userAgent;
    const iosDevice =
      /iPad|iPhone|iPod/.test(ua) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    setIsIos(iosDevice);
    setIsStandalone(window.matchMedia('(display-mode: standalone)').matches);
  }, []);

  if (!ready || settings.permissionBannerDismissed) return null;
  // Bogga settings-ka waxaa jira card permission oo gaar ah — banner-ka halkan ha soo bixin.
  if (pathname !== '/') return null;
  if (permission === 'granted' && !justGranted) return null;

  const handleEnable = async () => {
    const result = await request();
    if (result === 'granted') {
      setJustGranted(true);
      window.setTimeout(() => setJustGranted(false), 2500);
    }
  };

  const isUnsupported = support === 'unsupported';
  const isInsecure = support === 'insecure';
  const isDenied = permission === 'denied';

  let title = t.notifications.permissionTitle;
  let body: string = t.notifications.permissionBody;

  if (justGranted) {
    title = t.notifications.permissionGranted;
    body = t.notifications.permissionBody;
  } else if (isInsecure) {
    title = t.notifications.permissionUnsupportedTitle;
    body = t.notifications.permissionInsecureBody;
  } else if (isUnsupported) {
    title = t.notifications.permissionUnsupportedTitle;
    body = t.notifications.permissionUnsupportedBody;
  } else if (isDenied) {
    title = t.notifications.permissionDeniedTitle;
    body = t.notifications.permissionDeniedBody;
  }

  const canAsk = !isUnsupported && !isInsecure && !isDenied && permission === 'default';

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="mx-auto mb-4 w-full max-w-6xl px-4 sm:px-6"
      role="region"
      aria-label={t.notifications.permissionTitle}
    >
      <div className="relative flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/[0.04] p-4 pr-11 shadow-soft">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
          {justGranted ? (
            <ShieldCheck className="size-5" aria-hidden="true" />
          ) : (
            <BellRing className="size-5" aria-hidden="true" />
          )}
        </span>

        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-foreground">{title}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{body}</p>

          {isIos && !isStandalone && canAsk ? (
            <p className="mt-2 rounded-lg bg-accent/60 px-2.5 py-1.5 text-xs text-accent-foreground">
              {t.notifications.permissionIosBody}
            </p>
          ) : null}

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {canAsk ? (
              <Button size="sm" onClick={handleEnable}>
                {t.notifications.permissionEnable}
              </Button>
            ) : null}
            <Button variant="ghost" size="sm" onClick={dismissPermissionBanner}>
              {t.notifications.permissionLater}
            </Button>
          </div>
        </div>

        <button
          type="button"
          onClick={dismissPermissionBanner}
          aria-label={t.common.close}
          className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
    </motion.div>
  );
}
