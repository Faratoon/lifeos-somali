'use client';

import { useEffect } from 'react';
import { I18nProvider } from '@/lib/i18n/provider';
import { registerServiceWorker } from '@/lib/notifications';

/** Service worker-ka diiwaangeli (PWA + notifications). */
function ServiceWorkerRegistrar() {
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      void registerServiceWorker();
    }
  }, []);
  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider>
      <ServiceWorkerRegistrar />
      {children}
    </I18nProvider>
  );
}
