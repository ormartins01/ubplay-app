import { useEffect, useState } from 'react';
import { Platform } from 'react-native';

import initialSchedule from '~/data/programSchedule.json';
import { parseSchedule, scheduleUrl, type Schedule } from '~/lib/programSchedule';

const stationClock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'America/Sao_Paulo',
  weekday: 'short',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

function getStationTime() {
  const parts = stationClock.formatToParts(new Date());
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(
    parts.find((part) => part.type === 'weekday')?.value ?? ''
  );
  const hour = parts.find((part) => part.type === 'hour')?.value;
  const minute = parts.find((part) => part.type === 'minute')?.value;
  return { day, time: `${hour}:${minute}` };
}

export function useProgramSchedule() {
  const [clock, setClock] = useState(getStationTime);
  const [schedule, setSchedule] = useState<Schedule>(initialSchedule);

  useEffect(() => {
    const timer = setInterval(() => setClock(getStationTime()), 15_000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (Platform.OS === 'web') return;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10_000);

    async function refreshSchedule() {
      try {
        const response = await fetch(scheduleUrl, { signal: controller.signal });
        if (!response.ok) return;
        const nextSchedule = parseSchedule(await response.text());
        if (!controller.signal.aborted) setSchedule(nextSchedule);
      } catch {
        return;
      } finally {
        clearTimeout(timeout);
      }
    }

    void refreshSchedule();
    return () => {
      controller.abort();
      clearTimeout(timeout);
    };
  }, []);

  return { clock, schedule };
}
