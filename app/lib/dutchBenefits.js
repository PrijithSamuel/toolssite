// 2027 benefit figures. Child benefit is the second half of 2026, because the SVB had not
// published 2027 amounts when this was written. Update every January and July.
const MIN_YEARLY = 24;

export function zorgtoeslag(income, hasPartner) {
  const threshold = 30910;
  const premium = 2286 * (hasPartner ? 2 : 1);
  const own = threshold * (hasPartner ? 0.04307 : 0.0193) + Math.max(0, income - threshold) * 0.1376;
  const yearly = premium - own;
  return yearly < MIN_YEARLY ? 0 : yearly / 12;
}

export const MAX_RENT = 959.71;

export function huurtoeslag(income, rent, people) {
  const single = people <= 1;
  const base = single ? 212.7 : 210.89;
  const quality = 517.14;
  const cap = people <= 2 ? 740.12 : 793.18;
  const r = Math.min(rent, MAX_RENT);
  const slice = (from, to) => Math.max(0, Math.min(r, to) - from);
  const full = slice(base, quality) + slice(quality, cap) * 0.65 + slice(cap, MAX_RENT) * 0.4;
  const taper = (Math.max(0, income - (single ? 24150 : 32475)) * (single ? 0.27 : 0.22)) / 12;
  const monthly = full - taper;
  return monthly * 12 < MIN_YEARLY ? 0 : monthly;
}

export const CHILD_BENEFIT_QUARTER = { young: 298.4, middle: 362.35, teen: 426.29 };

export const CHILDCARE_TYPES = {
  daycare: { label: "Daycare (kinderdagverblijf)", rate: 11.6 },
  bso: { label: "After-school care (BSO)", rate: 10.31 },
  childminder: { label: "Childminder (gastouder)", rate: 8.77 },
};
export const MAX_CHILDCARE_HOURS = 230; // per child per month

// [income up to, first child %, other children %]
const CHILDCARE_TABLE = [
  [71903, 96, 96],
  [75835, 95.6, 96],
  [79769, 93.3, 95.7],
  [83698, 91, 95.4],
  [87632, 88.8, 94.7],
  [91562, 86.3, 94.2],
  [95493, 84, 93.7],
  [99425, 81.8, 93],
  [103355, 79.4, 92.4],
  [107292, 77.2, 92],
  [111222, 74.7, 91.7],
  [115152, 72.4, 91],
  [119084, 70.2, 90.6],
  [123091, 67.8, 90.1],
  [127120, 65.7, 89.4],
  [131145, 63.6, 88.9],
  [135171, 61.5, 88.5],
  [139195, 59.3, 88.2],
  [143223, 57.4, 87.5],
  [147250, 55.5, 86.9],
  [151278, 53.6, 86.5],
  [155300, 51.6, 85.9],
  [159325, 49.6, 85.5],
  [163355, 47.6, 84.8],
  [167379, 45.6, 84.2],
  [171405, 43.6, 83.2],
  [175430, 41.6, 82.9],
  [179458, 39.6, 82.1],
  [183489, 39.1, 81.2],
  [187511, 39.1, 80.6],
  [191537, 39.1, 79.7],
  [195560, 39.1, 79.2],
  [199589, 39.1, 78.4],
  [203618, 39.1, 77.7],
  [207645, 39.1, 77],
  [211670, 39.1, 76],
  [215691, 39.1, 75.5],
  [219722, 39.1, 74.8],
  [223746, 39.1, 74],
  [227773, 39.1, 73.3],
  [231800, 39.1, 72.7],
  [235824, 39.1, 71.9],
  [239851, 39.1, 71.1],
  [243876, 39.1, 70.6],
  [Infinity, 39.1, 69.7],
];

export function childcarePercent(income) {
  const row = CHILDCARE_TABLE.find(([upTo]) => income <= upTo);
  return { first: row[1] / 100, next: row[2] / 100 };
}

export function kinderopvangtoeslag(income, children, hoursPerWeek, type) {
  if (children < 1 || hoursPerWeek <= 0) return 0;
  const hours = Math.min((hoursPerWeek * 52) / 12, MAX_CHILDCARE_HOURS);
  const { first, next } = childcarePercent(income);
  return hours * CHILDCARE_TYPES[type].rate * (first + next * (children - 1));
}
