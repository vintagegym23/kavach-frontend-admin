/**
 * Time display utilities — UTC everywhere, IST at display layer only.
 * Single source of truth for all time formatting in the Admin panel.
 */

export const IST_TIMEZONE = 'Asia/Kolkata';

const IST_LOCALE = 'en-IN';

/** Full date + time in IST, 12-hour clock. E.g. "18 Mar 2026, 05:33 am" */
export const formatIST = (ts: string | Date | null | undefined): string => {
  if (!ts) return '—';
  const d = new Date(ts);
  if (isNaN(d.getTime())) return '—';
  return d.toLocaleString(IST_LOCALE, {
    timeZone: IST_TIMEZONE,
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

/** Date only in IST. E.g. "18/03/2026" */
export const formatISTDateOnly = (ts: string | Date | null | undefined): string => {
  if (!ts) return '—';
  const d = new Date(ts);
  if (isNaN(d.getTime())) return '—';
  return d.toLocaleDateString(IST_LOCALE, {
    timeZone: IST_TIMEZONE,
  });
};

/** Time-only in IST, 12-hour clock. E.g. "05:33 am" */
export function formatISTTime(ts: string | Date | null | undefined): string {
  if (!ts) return '—';
  const d = new Date(ts);
  if (isNaN(d.getTime())) return '—';
  return d.toLocaleTimeString(IST_LOCALE, {
    timeZone: IST_TIMEZONE,
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

/**
 * Police/audit display — returns both IST and UTC strings.
 * Use in evidence-grade views (Logs, Tickets).
 */
export function formatAudit(ts: string | Date | null | undefined): { ist: string; utc: string } {
  if (!ts) return { ist: '—', utc: '—' };
  const d = new Date(ts);
  if (isNaN(d.getTime())) return { ist: '—', utc: '—' };
  return {
    ist: d.toLocaleString(IST_LOCALE, {
      timeZone: IST_TIMEZONE,
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }),
    utc: d.toISOString().replace('T', ' ').replace(/\.\d{3}Z$/, ' UTC'),
  };
}
