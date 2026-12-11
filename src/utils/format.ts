// The SDK's own copy of the kit's utils/format.ts: the same names and arguments, which the kit's RelativeTime calls, on
// the browser's Intl instead of dayjs (the SDK takes no date library). Dates follow the UI language passed in, never
// the browser's locale.

/** "9 Oct 2026, 14:30" in the given language. */
export const formatDateTime = (value: string, language?: string) =>
  new Date(value).toLocaleString(language, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

const RELATIVE_UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ['year', 365 * 24 * 3600],
  ['month', 30 * 24 * 3600],
  ['week', 7 * 24 * 3600],
  ['day', 24 * 3600],
  ['hour', 3600],
  ['minute', 60],
];

/**
 * "2 days ago" / "in 3 hours" in the given language: the largest unit that fits, "now" under a minute. A time up to a
 * minute ahead is now too (the server's clock a little ahead of this computer's), as the kit's.
 */
export function formatRelative(value: string, language?: string, now = Date.now()) {
  const seconds = Math.round((new Date(value).getTime() - now) / 1000);
  const format = new Intl.RelativeTimeFormat(language, { numeric: 'auto' });
  const unit = RELATIVE_UNITS.find(([, size]) => Math.abs(seconds) >= size);
  return unit ? format.format(Math.trunc(seconds / unit[1]), unit[0]) : format.format(0, 'second');
}
