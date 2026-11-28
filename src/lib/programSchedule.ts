export const scheduleUrl = 'https://www.ubplay.com.br/grade-de-programacao/';

export type Program = {
  title: string;
  start: string;
  end: string;
  image?: string;
  url: string;
  rerun: boolean;
};

export type Schedule = Record<number, Program[]>;

export function isProgramOnAir(program: Program, time: string) {
  return program.start <= time && (time < program.end || program.end === '23:59');
}

export function getLivePrograms(schedule: Schedule, day: number, time: string) {
  const today = schedule[day] ?? [];
  const current = today.find((program) => isProgramOnAir(program, time));
  let next = today.find((program) => program.start > time);
  let nextDay = day;

  for (let offset = 1; !next && offset <= 7; offset++) {
    nextDay = (day + offset) % 7;
    next = schedule[nextDay]?.[0];
  }

  return { current, next, nextDay };
}

function decodeTitle(html: string) {
  const entities: Record<string, string> = { amp: '&', quot: '"', apos: "'", nbsp: ' ' };
  return html.trim().replace(/&(#x[\da-f]+|#\d+|amp|quot|apos|nbsp);/gi, (entity, code: string) => {
    if (!code.startsWith('#')) return entities[code] ?? entity;
    const value =
      code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : Number(code.slice(1));
    return value <= 0x10ffff ? String.fromCodePoint(value) : entity;
  });
}

export function parseSchedule(html: string): Schedule {
  const schedule: Schedule = {};
  for (const panel of html.matchAll(/data-wt-schedule-panel="([0-6])"[^>]*>([\s\S]*?)<\/ol>/g)) {
    const programs: Program[] = [];
    for (const [, item] of panel[2].matchAll(
      /<li\b[^>]*class="wt-schedule__item"[^>]*>([\s\S]*?)<\/li>/g
    )) {
      const times = item
        .match(/class="wt-schedule__time"[^>]*>([\s\S]*?)<\/p>/)?.[1]
        .match(/\b(?:[01]\d|2[0-4]):[0-5]\d\b/g);
      const title = item.match(/class="wt-schedule__title"\s+href="([^"]+)"[^>]*>\s*([^<]+)<\/a>/);
      if (times?.length !== 2 || !title || !title[1].startsWith('https://www.ubplay.com.br/')) {
        throw new Error('Horário inválido na grade da UB Play.');
      }
      programs.push({
        title: decodeTitle(title[2]),
        start: times[0],
        end: times[1],
        image: item.match(/<img\b[^>]*\ssrc="(https:\/\/www\.ubplay\.com\.br\/[^"]+)"/)?.[1],
        url: title[1],
        rerun: item.includes('wt-schedule__badge--rerun'),
      });
    }
    schedule[Number(panel[1])] = programs;
  }
  if (Object.keys(schedule).length !== 7 || !Object.values(schedule).some((day) => day.length)) {
    throw new Error('Grade semanal da UB Play indisponível.');
  }
  return schedule;
}
