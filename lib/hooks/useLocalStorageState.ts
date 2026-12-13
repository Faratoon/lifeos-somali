'use client';

import { useEffect, useState } from 'react';
import { readJSON, writeJSON } from '@/lib/storage';

/**
 * useState + localStorage (MVP persistence).
 * `ready` = false inta xogta la akhrinayo (SSR-safe, no hydration mismatch).
 *
 * MUSTAQBALKA (Supabase): halkan ku beddel readJSON/writeJSON → Supabase query,
 * ama ku hay sidii cache offline (PWA) oo la sync-garee.
 */
export function useLocalStorageState<T>(
  key: string,
  fallback: T,
  sanitize?: (raw: unknown) => T,
) {
  const [value, setValue] = useState<T>(fallback);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = readJSON<unknown>(key, fallback);
    setValue(sanitize ? sanitize(stored) : (stored as T));
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    if (!ready) return;
    writeJSON(key, value);
  }, [key, ready, value]);

  return { value, setValue, ready } as const;
}
