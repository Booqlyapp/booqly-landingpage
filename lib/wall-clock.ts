/**
 * Business wall-clock helpers for public booking.
 * Must match Flutter `DateTime(...).toIso8601String()` (no Z / no offset shift)
 * and backend `parseBookingDateTime`.
 */

/** Local calendar date as YYYY-MM-DD (never use toISOString — shifts the day in US TZs). */
export function formatLocalDateYmd(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Parse YYYY-MM-DD as a local calendar date (not UTC midnight). */
export function parseLocalYmd(ymd: string): Date {
  const [y, m, d] = ymd.split('-').map((part) => parseInt(part, 10));
  return new Date(y, (m || 1) - 1, d || 1, 0, 0, 0, 0);
}

/** Local wall clock as `YYYY-MM-DDTHH:mm:ss.sss` without timezone suffix. */
export function formatWallClockDateTime(date: Date): string {
  const ymd = formatLocalDateYmd(date);
  const h = String(date.getHours()).padStart(2, '0');
  const min = String(date.getMinutes()).padStart(2, '0');
  const s = String(date.getSeconds()).padStart(2, '0');
  const ms = String(date.getMilliseconds()).padStart(3, '0');
  return `${ymd}T${h}:${min}:${s}.${ms}`;
}

/**
 * Parse API booking ISO as **business wall-clock**.
 * Ignores a trailing `Z` / offset — digits are the booked local slot
 * (matches Flutter `DateHelper.parseWallClockDateTime` + backend
 * `parseBookingDateTime`).
 */
export function parseWallClockDateTime(input: string): Date {
  const match = String(input)
    .trim()
    .match(
      /(\d{4})-(\d{2})-(\d{2})[T\s](\d{2}):(\d{2})(?::(\d{2}))?(?:\.(\d{1,3}))?/
    );
  if (!match) return new Date(NaN);
  const ms = parseInt((match[7] ?? '0').padEnd(3, '0').slice(0, 3), 10);
  return new Date(
    Number(match[1]),
    Number(match[2]) - 1,
    Number(match[3]),
    Number(match[4]),
    Number(match[5]),
    Number(match[6] ?? '0'),
    ms
  );
}

/** Display "November 27, 2026 • 9:00 AM" from a wall-clock API datetime. */
export function formatWallClockWhen(iso: string): string {
  const d = parseWallClockDateTime(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const date = d.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
  const time = d.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
  return `${date} • ${time}`;
}

/** YYYY-MM-DD from wall-clock digits (safe for date pickers). */
export function wallClockDateYmd(iso: string): string {
  const match = String(iso)
    .trim()
    .match(/^(\d{4}-\d{2}-\d{2})/);
  if (match) return match[1];
  const d = parseWallClockDateTime(iso);
  if (Number.isNaN(d.getTime())) return '';
  return formatLocalDateYmd(d);
}

/** Slot label like "9:00 AM" + date → wall-clock ISO **without** `Z`. */
export function slotLabelToWallClockDateTime(
  dateYmd: string,
  slotLabel: string
): string {
  const match = slotLabel.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) {
    const [y, m, d] = dateYmd.split('-').map((p) => parseInt(p, 10));
    return formatWallClockDateTime(new Date(y, (m || 1) - 1, d || 1, 12, 0, 0, 0));
  }
  let hour = parseInt(match[1], 10);
  const minute = parseInt(match[2], 10);
  const ampm = match[3].toUpperCase();
  if (ampm === 'PM' && hour < 12) hour += 12;
  if (ampm === 'AM' && hour === 12) hour = 0;
  const [y, m, d] = dateYmd.split('-').map((p) => parseInt(p, 10));
  return formatWallClockDateTime(
    new Date(y, (m || 1) - 1, d || 1, hour, minute, 0, 0)
  );
}
