import { school, type School } from "@/data/school";

type NextOpenDay = "today" | "tomorrow" | "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday";

export type DayStatus =
  | { state: "open"; timeLabel: string; slot: School["schedule"][number] | null; closesLabel: string }
  | { state: "closed"; nextOpenDay: NextOpenDay; opensLabel: string };

type Hours = Pick<School, "opens" | "closes" | "schedule">;

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;
const DAY_MS = 86_400_000;

const pad = (n: number) => String(n).padStart(2, "0");
const iso = (d: Date) => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
const utc = (y: number, m: number, d: number) => new Date(Date.UTC(y, m - 1, d));
const minutesOf = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/** nth (1-based) given weekday of a month, or the last one when n is -1. */
function nthWeekday(year: number, month: number, weekday: number, n: number): Date {
  if (n === -1) {
    const last = utc(year, month + 1, 0);
    return utc(year, month, last.getUTCDate() - ((last.getUTCDay() - weekday + 7) % 7));
  }
  const first = utc(year, month, 1);
  return utc(year, month, 1 + ((weekday - first.getUTCDay() + 7) % 7) + (n - 1) * 7);
}

/** Saturday holidays are observed Friday, Sunday holidays Monday. */
function observed(d: Date): Date {
  const day = d.getUTCDay();
  if (day === 6) return new Date(d.getTime() - DAY_MS);
  if (day === 0) return new Date(d.getTime() + DAY_MS);
  return d;
}

/** ISO dates of the observed holidays for a year; January 1 on a Saturday is observed on December 31 of the previous year, so federalHolidays(2028) holds "2027-12-31". */
export function federalHolidays(year: number): string[] {
  const dates = [
    observed(utc(year, 1, 1)),
    nthWeekday(year, 1, 1, 3),
    nthWeekday(year, 2, 1, 3),
    nthWeekday(year, 5, 1, -1),
    observed(utc(year, 6, 19)),
    observed(utc(year, 7, 4)),
    nthWeekday(year, 9, 1, 1),
    nthWeekday(year, 10, 1, 2),
    observed(utc(year, 11, 11)),
    nthWeekday(year, 11, 4, 4),
    observed(utc(year, 12, 25)),
    utc(year, 12, 24),
  ];
  return dates.map(iso);
}

export function isClosedDate(isoDate: string): boolean {
  const [y, m, d] = isoDate.split("-").map(Number);
  const weekday = utc(y, m, d).getUTCDay();
  if (weekday === 0 || weekday === 6) return true;
  // Next year's list catches January 1 observed on December 31.
  return federalHolidays(y).includes(isoDate) || federalHolidays(y + 1).includes(isoDate);
}

export function formatTime(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  return `${h % 12 === 0 ? 12 : h % 12}:${pad(m)} ${h < 12 ? "AM" : "PM"}`;
}

function easternParts(now: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)!.value;
  const hour = Number(get("hour"));
  const minute = Number(get("minute"));
  return {
    date: `${get("year")}-${get("month")}-${get("day")}`,
    hour,
    minute,
    minutes: hour * 60 + minute,
  };
}

export function getDayStatus(now: Date, s: Hours = school): DayStatus {
  const e = easternParts(now);
  const opens = minutesOf(s.opens);
  const closes = minutesOf(s.closes);
  const todayClosed = isClosedDate(e.date);

  if (!todayClosed && e.minutes >= opens && e.minutes < closes) {
    const slot =
      [...s.schedule].reverse().find((x) => x.now && minutesOf(x.time) <= e.minutes) ?? null;
    return {
      state: "open",
      timeLabel: formatTime(`${pad(e.hour)}:${pad(e.minute)}`),
      slot,
      closesLabel: formatTime(s.closes),
    };
  }

  const opensLabel = formatTime(s.opens);
  if (!todayClosed && e.minutes < opens) {
    return { state: "closed", nextOpenDay: "today", opensLabel };
  }

  const [y, m, d] = e.date.split("-").map(Number);
  let ahead = 1;
  let next = utc(y, m, d + ahead);
  while (isClosedDate(iso(next))) {
    ahead += 1;
    next = utc(y, m, d + ahead);
  }
  const name = WEEKDAYS[next.getUTCDay()] as NextOpenDay;
  return { state: "closed", nextOpenDay: ahead === 1 ? "tomorrow" : name, opensLabel };
}

export function statusLine(status: DayStatus): string {
  if (status.state === "open") {
    return status.slot?.now
      ? `${status.timeLabel}. ${status.slot.now}`
      : `Open now until ${status.closesLabel}.`;
  }
  return `Closed now. Doors open ${status.nextOpenDay} at ${status.opensLabel}.`;
}
