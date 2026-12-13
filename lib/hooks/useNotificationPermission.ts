'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  getNotificationPermission,
  getNotificationSupport,
  requestNotificationPermission,
  type NotificationSupport,
} from '@/lib/notifications';

/**
 * Xaaladda notification permission (browser).
 * Wuu cusboonaadaa marka tab-ku mar kale muuqdo (user-ku settings beddeli karaa).
 */
export function useNotificationPermission() {
  const [support, setSupport] = useState<NotificationSupport>('unsupported');
  const [permission, setPermission] = useState<NotificationPermission | 'unsupported'>(
    'unsupported',
  );

  const sync = useCallback(() => {
    setSupport(getNotificationSupport());
    setPermission(getNotificationPermission());
  }, []);

  useEffect(() => {
    sync();
    document.addEventListener('visibilitychange', sync);

    // Permissions API: wuu cusboonaadaa marka permission-ku is-beddelo
    let status: PermissionStatus | null = null;
    if (typeof navigator !== 'undefined' && navigator.permissions?.query) {
      navigator.permissions
        .query({ name: 'notifications' as PermissionName })
        .then((result) => {
          status = result;
          result.addEventListener('change', sync);
        })
        .catch(() => {
          /* qaar browser-yada ma taageeraan query-ga */
        });
    }

    return () => {
      document.removeEventListener('visibilitychange', sync);
      status?.removeEventListener('change', sync);
    };
  }, [sync]);

  const request = useCallback(async () => {
    const result = await requestNotificationPermission();
    sync();
    return result;
  }, [sync]);

  return { support, permission, request, sync };
}
