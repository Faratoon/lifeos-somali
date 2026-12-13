'use client';

import { useEffect, useState } from 'react';
import { Bell, BellOff, BellRing, Check, ClipboardList, Droplets, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { useNotificationPermission } from '@/lib/hooks/useNotificationPermission';
import { useSettings } from '@/lib/hooks/useSettings';
import { useI18n } from '@/lib/i18n/provider';
import { formatTime } from '@/lib/date';
import { getNextWaterReminderTime, sendTestNotification } from '@/lib/notifications';

const HOURS = Array.from({ length: 24 }, (_, hour) => hour);

/**
 * Settings-ka xasuusinnada:
 *  - xaaladda permission + tijaabo
 *  - biyo (toggle, interval, waqtiyada)
 *  - planner (toggle, subax/fiid)
 *
 * NOTE: scheduler-ka wuxuu akhristaa isla settings-kan (localStorage).
 */
export function ReminderSettings() {
  const { t, lang } = useI18n();
  const { settings, ready, updateWater, updatePlanner } = useSettings();
  const { support, permission, request } = useNotificationPermission();

  const water = settings.reminders.water;
  const planner = settings.reminders.planner;

  /**
   * Waqtiga xasuusinta xigta waa mid ku xiran saacadda — sidaas darteed
   * waxaa lagu xisaabiyaa client-ka kaliya (useEffect), si aan hydration
   * mismatch u dhicin (server-rendered page vs client time).
   */
  const [nextWaterTime, setNextWaterTime] = useState<string | null>(null);

  useEffect(() => {
    if (!ready) return;
    const update = () => setNextWaterTime(getNextWaterReminderTime(settings));
    update();
    const interval = window.setInterval(update, 60_000);
    return () => window.clearInterval(interval);
  }, [ready, settings]);

  const hourLabel = (hour: number) => {
    if (hour === 24) return lang === 'so' ? '24:00' : '12:00 AM';
    return formatTime(`${String(hour).padStart(2, '0')}:00`, lang);
  };

  const handleEnable = async () => {
    await request();
  };

  const handleTest = async () => {
    if (permission !== 'granted') {
      const result = await request();
      if (result !== 'granted') return;
    }
    await sendTestNotification(lang);
  };

  const statusIcon = permission === 'granted' ? BellRing : permission === 'denied' ? BellOff : Bell;
  const StatusIcon = statusIcon;

  let statusText = t.notifications.permissionBody;
  if (permission === 'granted') statusText = t.notifications.permissionGranted;
  else if (permission === 'denied') statusText = t.notifications.permissionDeniedBody;
  else if (support === 'insecure') statusText = t.notifications.permissionInsecureBody;
  else if (support === 'unsupported') statusText = t.notifications.permissionUnsupportedBody;

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Xaaladda notifications */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <StatusIcon className="size-4" aria-hidden="true" />
            </span>
            {t.notifications.title}
          </CardTitle>
          <CardDescription>{t.notifications.subtitle}</CardDescription>
        </CardHeader>

        <CardContent className="space-y-3">
          <p className="rounded-xl bg-muted/60 p-3 text-sm leading-relaxed text-muted-foreground">
            {statusText}
          </p>

          <div className="flex flex-wrap gap-2">
            {support === 'supported' && permission === 'default' ? (
              <Button size="sm" onClick={handleEnable}>
                <Bell className="size-4" aria-hidden="true" />
                {t.notifications.permissionEnable}
              </Button>
            ) : null}

            {permission === 'granted' ? (
              <Button variant="outline" size="sm" onClick={handleTest}>
                <Send className="size-4" aria-hidden="true" />
                {t.notifications.testButton}
              </Button>
            ) : null}
          </div>

          <p className="text-xs leading-relaxed text-muted-foreground">
            {t.notifications.localNote}
          </p>
        </CardContent>
      </Card>

      {/* Biyo */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <span className="flex size-8 items-center justify-center rounded-lg bg-lagoon-100 text-lagoon-700">
                <Droplets className="size-4" aria-hidden="true" />
              </span>
              {t.notifications.waterSection}
            </CardTitle>
            <Switch
              id="water-reminders-enabled"
              checked={water.enabled}
              onCheckedChange={(checked) => updateWater({ enabled: checked })}
              aria-label={t.notifications.waterToggle}
            />
          </div>
          <CardDescription>{t.notifications.waterToggle}</CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label htmlFor="water-interval">{t.notifications.waterEvery}</Label>
              <Select
                id="water-interval"
                value={water.intervalHours}
                onChange={(event) => updateWater({ intervalHours: Number(event.target.value) })}
                disabled={!water.enabled}
              >
                {[1, 2, 3, 4].map((hours) => (
                  <option key={hours} value={hours}>
                    {t.notifications.waterEveryValue(hours)}
                  </option>
                ))}
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="water-start">{t.notifications.waterFrom}</Label>
              <Select
                id="water-start"
                value={water.startHour}
                onChange={(event) => {
                  const startHour = Number(event.target.value);
                  updateWater({
                    startHour,
                    endHour: Math.max(water.endHour, startHour + 1),
                  });
                }}
                disabled={!water.enabled}
              >
                {HOURS.map((hour) => (
                  <option key={hour} value={hour}>
                    {hourLabel(hour)}
                  </option>
                ))}
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="water-end">{t.notifications.waterTo}</Label>
              <Select
                id="water-end"
                value={water.endHour}
                onChange={(event) => updateWater({ endHour: Number(event.target.value) })}
                disabled={!water.enabled}
              >
                {[...HOURS.slice(water.startHour + 1), 24].map((hour) => (
                  <option key={hour} value={hour}>
                    {hourLabel(hour)}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <p className="text-xs font-medium text-primary" aria-live="polite">
            {water.enabled && nextWaterTime
              ? t.notifications.waterNext(formatTime(nextWaterTime, lang))
              : t.notifications.waterNone}
          </p>
          <p className="text-[11px] text-muted-foreground">{t.notifications.scheduleNote}</p>
        </CardContent>
      </Card>

      {/* Planner */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <span className="flex size-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <ClipboardList className="size-4" aria-hidden="true" />
              </span>
              {t.notifications.plannerSection}
            </CardTitle>
            <Switch
              id="planner-reminders-enabled"
              checked={planner.enabled}
              onCheckedChange={(checked) => updatePlanner({ enabled: checked })}
              aria-label={t.notifications.plannerToggle}
            />
          </div>
          <CardDescription>{t.notifications.plannerToggle}</CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="planner-morning">{t.notifications.morningTime}</Label>
              <Input
                id="planner-morning"
                type="time"
                value={planner.morningTime}
                onChange={(event) => updatePlanner({ morningTime: event.target.value })}
                disabled={!planner.enabled}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="planner-evening">{t.notifications.eveningTime}</Label>
              <Input
                id="planner-evening"
                type="time"
                value={planner.eveningTime}
                onChange={(event) => updatePlanner({ eveningTime: event.target.value })}
                disabled={!planner.enabled}
              />
            </div>
          </div>

          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Check className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
            {t.notifications.scheduleNote}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
