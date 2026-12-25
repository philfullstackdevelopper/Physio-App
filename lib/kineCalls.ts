// Premier appel de 10 minutes, réservé sur /kine : horaires et règles pures,
// testés dans kineCalls.test.ts.

// ── Les disponibilités de Philippe, à modifier ici ──────────────────────────
/** Heures proposées du lundi au vendredi, à l'heure de Paris. */
export const CALL_TIMES = ["12:00", "12:30", "13:00", "13:30", "18:00", "18:30", "19:00", "19:30"];
/** Jours sans appel : fériés à date variable, vacances… (AAAA-MM-JJ). */
export const CLOSED_DAYS = ["2027-03-29", "2027-05-06", "2027-05-17", "2028-04-17", "2028-05-25", "2028-06-05"];
// ─────────────────────────────────────────────────────────────────────────────

const HOLIDAYS = ["01-01", "05-01", "05-08", "07-14", "08-15", "11-01", "11-11", "12-25"];
const MIN_NOTICE_MS = 2 * 3600_000;
const DAYS_SHOWN = 5;
export const CALL_MINUTES = 10;

const paris = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Europe/Paris",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

/** « 2026-12-22 12:30 », à l'heure de Paris. */
function parisStamp(ms: number): string {
  const p = Object.fromEntries(paris.formatToParts(ms).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute}`;
}

/** Heure de Paris (été ou hiver) → instant. */
function fromParis(day: string, time: string): number {
  const utc = Date.parse(`${day}T${time}:00Z`);
  const winter = utc - 3600_000;
  return parisStamp(winter) === `${day} ${time}` ? winter : utc - 2 * 3600_000;
}

/** Une période occupée : début et fin (exclue), en millisecondes. */
export type Range = [start: number, end: number];

/**
 * Rendez-vous Google Agenda → périodes occupées. Ignorés : annulés, refusés par
 * Philippe, ou marqués « Disponible » (journées entières par défaut).
 */
export function busyRanges(items: unknown[]): Range[] {
  type When = { dateTime?: string; date?: string };
  type Item = {
    start?: When;
    end?: When;
    status?: string;
    transparency?: string;
    attendees?: { self?: boolean; responseStatus?: string }[];
  };
  const at = (w?: When) => (w?.dateTime ? Date.parse(w.dateTime) : w?.date ? fromParis(w.date, "00:00") : NaN);
  return (items as Item[])
    .filter((e) => e.status !== "cancelled" && e.transparency !== "transparent")
    .filter((e) => !e.attendees?.some((a) => a.self && a.responseStatus === "declined"))
    .map((e): Range => [at(e.start), at(e.end)])
    .filter(([start, end]) => end > start);
}

/** Les prochains jours où il reste des heures libres (instants ISO). */
export function openDays(now: number, taken: Iterable<number> = [], agenda: Range[] = []): { day: string; slots: string[] }[] {
  const booked = new Set(taken);
  const free = (ms: number) =>
    !booked.has(ms) && !agenda.some(([start, end]) => start < ms + CALL_MINUTES * 60_000 && end > ms);
  const out: { day: string; slots: string[] }[] = [];
  const first = Date.parse(`${parisStamp(now).slice(0, 10)}T00:00:00Z`);
  for (let i = 0; i < 40 && out.length < DAYS_SHOWN; i++) {
    const date = new Date(first + i * 86_400_000);
    const day = date.toISOString().slice(0, 10);
    const weekday = date.getUTCDay();
    if (weekday === 0 || weekday === 6 || HOLIDAYS.includes(day.slice(5)) || CLOSED_DAYS.includes(day)) continue;
    const slots = CALL_TIMES.map((time) => fromParis(day, time))
      .filter((ms) => ms >= now + MIN_NOTICE_MS && free(ms))
      .map((ms) => new Date(ms).toISOString());
    if (slots.length > 0) out.push({ day, slots });
  }
  return out;
}

/** « 12 h 30 » / « 12:30 pm », à l'heure de Paris, sans coupure de ligne possible. */
export function callTime(iso: string, locale: string): string {
  const [h, m] = parisStamp(Date.parse(iso)).slice(11).split(":").map(Number);
  if (locale === "en") return `${h % 12 || 12}:${String(m).padStart(2, "0")}\u00a0${h < 12 ? "am" : "pm"}`;
  if (locale !== "fr") return `${h}:${String(m).padStart(2, "0")}`;
  return m === 0 ? `${h}\u00a0h` : `${h}\u00a0h\u00a0${String(m).padStart(2, "0")}`;
}

/** « mardi 22 décembre » / « Tuesday 22 December », à Paris. */
export function callDate(iso: string, locale: string): string {
  return new Intl.DateTimeFormat(locale === "en" ? "en-GB" : locale === "fr" ? "fr-FR" : locale, {
    timeZone: "Europe/Paris",
    weekday: "long",
    day: "numeric",
    month: "long",
  })
    .format(Date.parse(iso))
    .replace(",", "");
}

/** « 06 12 34 56 78 » → « 0612345678 », « 0032 … » → « +32… » ; null si ce n'est pas un numéro. */
export function cleanPhone(input: string): string | null {
  const s = input.replace(/\(0\)/g, "").replace(/[\s.\-/()]/g, "").replace(/^00/, "+");
  return /^\+?[0-9]{8,15}$/.test(s) ? s : null;
}

/** Page d'où vient le kiné (/kine?s=guide-wibbi) : un mot court, sinon « direct ». */
export function callSource(v: unknown): string {
  return typeof v === "string" && /^[a-z0-9-]{1,60}$/.test(v) ? v : "direct";
}

/**
 * Lien vidéo valable (https), sinon null. Secours si Google Agenda n'est pas relié :
 * KINE_CALL_URL (Scalingo), une salle fixe. Sans l'un ni l'autre : appel par téléphone.
 */
export function videoRoom(url: string | undefined): string | null {
  const s = url?.trim() ?? "";
  return /^https:\/\/[^\s"<>]+$/.test(s) ? s : null;
}

/** Fichier d'agenda (.ics) de l'appel, avec le lien vidéo s'il y en a un. */
export function callIcs(iso: string, title: string, link?: string | null): string {
  const stamp = (ms: number) => new Date(ms).toISOString().replace(/[-:]|\.\d{3}/g, "");
  const start = Date.parse(iso);
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//EasyPhysio//Appel//FR",
    "BEGIN:VEVENT",
    `UID:appel-${start}@easyphysio.fr`,
    `DTSTAMP:${stamp(start)}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(start + CALL_MINUTES * 60_000)}`,
    `SUMMARY:${title}`,
    ...(link ? [`LOCATION:${link.replace(/[\\;,]/g, "\\$&")}`, `URL:${link}`] : []),
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}
