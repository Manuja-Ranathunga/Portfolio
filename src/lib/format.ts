const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/**
 * Dates are formatted from their YYYY-MM-DD string rather than through
 * `Date`, so the output never depends on the server's or reader's time zone.
 */
function parts(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return { year, month: MONTHS[month - 1], day };
}

/** "28 June 2026" */
export function formatDate(iso: string) {
  const { year, month, day } = parts(iso);
  return `${day} ${month} ${year}`;
}

/** "June 2026" */
export function formatMonth(iso: string) {
  const { year, month } = parts(iso);
  return `${month} ${year}`;
}

/** "28 Jun" */
export function formatShort(iso: string) {
  const { month, day } = parts(iso);
  return `${day} ${month.slice(0, 3)}`;
}

/** "Machine Learning" -> "machine-learning" */
export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function yearOf(iso: string) {
  return iso.slice(0, 4);
}

/** Group items by year (newest year first), keeping their order within a year. */
export function groupByYear<T extends { date: string }>(items: T[]) {
  const groups = new Map<string, T[]>();
  for (const item of items) {
    const year = yearOf(item.date);
    groups.set(year, [...(groups.get(year) ?? []), item]);
  }
  return [...groups.entries()]
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([year, entries]) => ({ year, entries }));
}
