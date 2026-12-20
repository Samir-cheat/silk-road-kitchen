export interface DateOption {
  value: string;       // YYYY-MM-DD
  label: string;       // e.g. 'Fri, Dec 25'
  shortDay: string;    // e.g. 'Fri'
  dayNum: string;      // e.g. '25'
}

export const TIME_SLOTS: string[] = [
  '17:00',
  '18:00',
  '19:00',
  '20:00',
  '21:00',
  '22:00',
];

/**
 * Formats integer UZS price with space separators, e.g. 55000 -> "55 000 UZS"
 */
export function formatUZS(amount: number): string {
  const formatted = Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${formatted} UZS`;
}

/**
 * Converts "HH:MM" to minutes since midnight.
 */
export function timeToMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

/**
 * Converts minutes since midnight back to "HH:MM".
 */
export function minutesToTime(totalMinutes: number): string {
  const clamped = ((totalMinutes % 1440) + 1440) % 1440;
  const h = Math.floor(clamped / 60);
  const m = clamped % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

/**
 * Upcoming selectable reservation dates (includes Friday Dec 25 & Saturday Dec 26 clearly).
 */
export const UPCOMING_DATES: DateOption[] = [
  { value: '2026-12-23', label: 'Wed, Dec 23', shortDay: 'Wed', dayNum: '23' },
  { value: '2026-12-24', label: 'Thu, Dec 24', shortDay: 'Thu', dayNum: '24' },
  { value: '2026-12-25', label: 'Fri, Dec 25', shortDay: 'Fri', dayNum: '25' },
  { value: '2026-12-26', label: 'Sat, Dec 26', shortDay: 'Sat', dayNum: '26' },
  { value: '2026-12-27', label: 'Sun, Dec 27', shortDay: 'Sun', dayNum: '27' },
];
