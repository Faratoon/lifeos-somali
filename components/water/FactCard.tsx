'use client';

import { useState } from 'react';
import { Lightbulb, RefreshCw } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getFactForDay } from '@/lib/facts';
import { useI18n } from '@/lib/i18n/provider';

interface FactCardProps {
  dayKey: string;
}

/**
 * Xaqiiqo cilmi ah oo maalinle beddelma — isha waa la xaqiijin karaa.
 * "Xaqiiqo kale" wuxuu beddelaa xaqiiqada (ma aha mid la kaydiyo).
 */
export function FactCard({ dayKey }: FactCardProps) {
  const { t, lang } = useI18n();
  const [shift, setShift] = useState(0);
  const fact = getFactForDay(dayKey, shift);

  return (
    <Card className="border-accent/70 bg-gradient-to-br from-sand-50 to-card">
      <CardHeader className="gap-2 pb-3">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <span className="flex size-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
              <Lightbulb className="size-4" aria-hidden="true" />
            </span>
            {t.water.factTitle}
          </CardTitle>
          <Badge variant="sand" className="shrink-0">
            <span aria-hidden="true">💧</span>
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <p className="text-sm leading-relaxed text-foreground/90">{fact.text[lang]}</p>

        <div className="flex items-center justify-between gap-2">
          <a
            href={fact.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-medium text-muted-foreground underline decoration-border underline-offset-2 transition-colors hover:text-primary"
          >
            {t.water.factSource}: {fact.sourceName}
          </a>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShift((prev) => prev + 1)}
            className="h-7 shrink-0 px-2 text-xs text-muted-foreground hover:text-foreground"
          >
            <RefreshCw className="size-3" aria-hidden="true" />
            {t.water.factAnother}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
