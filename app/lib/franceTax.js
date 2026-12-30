// 2026 scale (tax on 2025 income), service-public.gouv.fr. The scale for 2026 income had been
// adopted but not yet published when this was written. Update once it is in force.
export const BRACKETS = [
  { min: 0, max: 11600, rate: 0, label: "0%" },
  { min: 11600, max: 29579, rate: 0.11, label: "11%" },
  { min: 29579, max: 84577, rate: 0.3, label: "30%" },
  { min: 84577, max: 181917, rate: 0.41, label: "41%" },
  { min: 181917, max: Infinity, rate: 0.45, label: "45%" },
];

const HALF_PART_CAP = 1807;
const SINGLE_PARENT_CAP = 4262; // for the full part given by the first child

export const HOUSEHOLDS = [
  { id: "single", label: "1 part — Célibataire / Single", parts: 1, base: 1, cap: 0 },
  { id: "parent1", label: "2 parts — Parent isolé + 1 enfant / Single parent", parts: 2, base: 1, cap: SINGLE_PARENT_CAP },
  { id: "parent2", label: "2.5 parts — Parent isolé + 2 enfants", parts: 2.5, base: 1, cap: SINGLE_PARENT_CAP + HALF_PART_CAP },
  { id: "couple", label: "2 parts — Couple sans enfant / No children", parts: 2, base: 2, cap: 0 },
  { id: "couple1", label: "2.5 parts — Couple + 1 enfant", parts: 2.5, base: 2, cap: HALF_PART_CAP },
  { id: "couple2", label: "3 parts — Couple + 2 enfants", parts: 3, base: 2, cap: HALF_PART_CAP * 2 },
  { id: "couple3", label: "4 parts — Couple + 3 enfants", parts: 4, base: 2, cap: HALF_PART_CAP * 4 },
  { id: "couple4", label: "5 parts — Couple + 4 enfants", parts: 5, base: 2, cap: HALF_PART_CAP * 6 },
];

function scale(income, parts) {
  const q = income / parts;
  return parts * BRACKETS.reduce((t, b) => (q > b.min ? t + (Math.min(q, b.max) - b.min) * b.rate : t), 0);
}

export function calcFrenchTax(income, household) {
  const { parts, base, cap } = household;
  const beforeCap = scale(income, parts);
  const gross = Math.max(beforeCap, scale(income, base) - cap);
  const decote = Math.min(gross, Math.max(0, (base === 2 ? 1483 : 897) - gross * 0.4525));
  return { beforeCap, capAdjustment: gross - beforeCap, gross, decote, tax: gross - decote };
}
