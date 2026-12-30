// Calendar-date helpers. Dates are "YYYY-MM-DD" strings read in local time,
// so results do not shift by a day in other time zones.
export function toDateString(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function parseDate(str) {
  return new Date(`${str}T00:00:00`);
}

const dayNumber = (d) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000;

export function daysBetween(a, b) {
  return dayNumber(b) - dayNumber(a);
}

// Moves to the last day of the month when the day does not exist (31 Jan + 1 month = 28 or 29 Feb)
function addMonths(d, months) {
  const first = new Date(d.getFullYear(), d.getMonth() + months, 1);
  const lastDay = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  first.setDate(Math.min(d.getDate(), lastDay));
  return first;
}

// Whole years, months and leftover days between two dates, start <= end
export function calendarDiff(start, end) {
  let total = (end.getFullYear() - start.getFullYear()) * 12 + end.getMonth() - start.getMonth();
  if (addMonths(start, total) > end) total--;
  return {
    years: Math.floor(total / 12),
    months: total % 12,
    days: daysBetween(addMonths(start, total), end),
    totalMonths: total,
  };
}
