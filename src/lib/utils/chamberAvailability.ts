// Client mirror of infinimed-server/src/lib/chamberAvailability.ts.
// The server is the source of truth and rejects anything this lets through.

export type IAvailabilitySlot = {
  day: number; // 0 = Sunday … 6 = Saturday
  start_time: string; // "HH:mm", Dhaka time
  end_time: string;
};

export type IChamberLocation = {
  name: string;
  address: string;
  lat?: number;
  long?: number;
};

export type IChamberFields = {
  availability?: IAvailabilitySlot[];
  location?: IChamberLocation;
  slot_minutes?: number;
};

// Bangladesh is UTC+6 all year (no DST).
const DHAKA_OFFSET_MS = 6 * 60 * 60 * 1000;
const DEFAULT_SLOT_MINUTES = 30;
const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const isChamberService = (service?: IChamberFields | null) =>
  Array.isArray(service?.availability);

export const slotMinutesOf = (service: IChamberFields) =>
  service.slot_minutes && service.slot_minutes > 0
    ? service.slot_minutes
    : DEFAULT_SLOT_MINUTES;

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

const toHHmm = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

/** "17:30" → "5:30 PM" */
export const to12h = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${suffix}`;
};

const formatRange = (start: string, end: string) => {
  const s = to12h(start);
  const e = to12h(end);
  // "5:00–9:00 PM" when both share AM/PM, else "11:00 AM–1:00 PM".
  return s.slice(-2) === e.slice(-2) ? `${s.slice(0, -3)}–${e}` : `${s}–${e}`;
};

/**
 * One line per distinct set of hours, days in week order, e.g.
 * ["Sun, Tue, Thu · 10:00 AM–1:00 PM", "Thu · 6:00–8:00 PM"].
 */
export const summarizeAvailability = (availability: IAvailabilitySlot[]) => {
  const byHours = new Map<string, Set<number>>();
  [...availability]
    .sort(
      (a, b) =>
        a.day - b.day || toMinutes(a.start_time) - toMinutes(b.start_time),
    )
    .forEach((s) => {
      const key = `${s.start_time}-${s.end_time}`;
      if (!byHours.has(key)) byHours.set(key, new Set());
      byHours.get(key)!.add(s.day);
    });
  return Array.from(byHours.entries())
    .sort(([a], [b]) => toMinutes(a.split('-')[0]) - toMinutes(b.split('-')[0]))
    .map(([key, days]) => {
      const [start, end] = key.split('-');
      const dayList = Array.from(days)
        .sort((a, b) => a - b)
        .map((d) => DAY_NAMES[d])
        .join(', ');
      return `${dayList} · ${formatRange(start, end)}`;
    });
};

/** Today's calendar date and minutes-since-midnight in Dhaka. */
const dhakaNow = (now: Date) => {
  const shifted = new Date(now.getTime() + DHAKA_OFFSET_MS);
  return {
    y: shifted.getUTCFullYear(),
    m: shifted.getUTCMonth(),
    d: shifted.getUTCDate(),
    minutes: shifted.getUTCHours() * 60 + shifted.getUTCMinutes(),
  };
};

/**
 * Bookable start times ("HH:mm", Dhaka) for the calendar day the user picked.
 * `date` is a DayPicker date: only its year/month/day are used, so the
 * customer's own timezone doesn't matter.
 */
export const chamberSlotsForDate = (
  service: IChamberFields,
  date: Date,
  now: Date = new Date(),
): string[] => {
  const slot = slotMinutesOf(service);
  const today = dhakaNow(now);
  const key = (y: number, m: number, d: number) => y * 10000 + m * 100 + d;
  const picked = key(date.getFullYear(), date.getMonth(), date.getDate());
  const current = key(today.y, today.m, today.d);
  if (picked < current) return [];
  // A slot must start strictly after "now" to be offered for today.
  const earliest = picked === current ? today.minutes + 1 : 0;

  const weekday = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
  ).getDay();

  const starts = new Set<number>();
  (service.availability ?? [])
    .filter((s) => s.day === weekday)
    .forEach((s) => {
      const close = toMinutes(s.end_time);
      for (let t = toMinutes(s.start_time); t + slot <= close; t += slot) {
        if (t >= earliest) starts.add(t);
      }
    });
  return Array.from(starts)
    .sort((a, b) => a - b)
    .map(toHHmm);
};

export const chamberSlotEnd = (service: IChamberFields, start: string) =>
  toHHmm(toMinutes(start) + slotMinutesOf(service));

/**
 * ISO instant for a Dhaka wall-clock time on the date string the cart stores
 * (Date#toDateString, e.g. "Sun Dec 13 2026").
 */
export const dhakaISO = (dateString: string, hhmm: string) => {
  const d = new Date(dateString);
  const pad = (n: number) => String(n).padStart(2, '0');
  return new Date(
    `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${hhmm}:00+06:00`,
  ).toISOString();
};

export const googleMapsLink = (location: IChamberLocation) =>
  location.lat !== undefined && location.long !== undefined
    ? `https://www.google.com/maps/search/?api=1&query=${location.lat},${location.long}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${location.name}, ${location.address}`,
      )}`;
