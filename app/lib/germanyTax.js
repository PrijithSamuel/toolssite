// Income tax tariff in force since 1 January 2026 (§ 32a EStG). The 2027 tariff was not law when this
// was written, and the Finance Ministry told employers to start 2027 with the 2026 tables.
// Social insurance figures are for 2027. Update every January.
export const BBG_PENSION = 106200; // pension and unemployment insurance, per year
export const BBG_HEALTH = 76500; // health and care insurance, per year
export const RATES = { pension: 0.093, unemployment: 0.013, health: 0.0875 }; // employee shares; health = 7.3% + half of 2.9%

export function incomeTax(taxable) {
  const x = Math.floor(Math.max(0, taxable));
  let tax;
  if (x <= 12348) tax = 0;
  else if (x <= 17799) { const y = (x - 12348) / 10000; tax = (914.51 * y + 1400) * y; }
  else if (x <= 69878) { const z = (x - 17799) / 10000; tax = (173.1 * z + 2397) * z + 1034.87; }
  else if (x <= 277825) tax = 0.42 * x - 11135.63;
  else tax = 0.45 * x - 19470.38;
  return Math.floor(tax);
}

export function careRates(childless, saxony = false) {
  return { employee: (saxony ? 0.023 : 0.018) + (childless ? 0.009 : 0), employer: saxony ? 0.013 : 0.018 };
}

// Lump-sum deduction for social contributions in payroll tax (§ 39b Abs. 2 Satz 5 Nr. 3 EStG)
function socialAllowance(annual, klasse, careRate, isPrivate) {
  const pension = Math.min(annual, BBG_PENSION) * RATES.pension;
  // Uses the reduced health rate (7.0%) plus half of the average additional rate
  const healthCare = isPrivate ? 0 : Math.min(annual, BBG_HEALTH) * (0.0845 + careRate);
  const unemployment = klasse === 6 ? 0
    : Math.min(Math.min(annual, BBG_PENSION) * RATES.unemployment, Math.max(0, 1900 - healthCare));
  return pension + healthCare + unemployment;
}

export function taxableWage(annual, klasse, careRate, isPrivate = false) {
  const lumpSums = klasse === 6 ? 0 : 1230 + 36;
  const singleParent = klasse === 2 ? 4260 : 0;
  return Math.max(0, Math.floor(annual - lumpSums - singleParent - Math.ceil(socialAllowance(annual, klasse, careRate, isPrivate))));
}

// Classes V and VI (§ 39b Abs. 2 Satz 7 EStG)
function class56Tax(x) {
  const base = (v) => Math.max(Math.floor(v * 0.14), 2 * (incomeTax(v * 1.25) - incomeTax(v * 0.75)));
  if (x <= 14071) return base(x);
  if (x <= 34939) return Math.floor(Math.min(base(x), base(14071) + (x - 14071) * 0.42));
  const at34939 = Math.min(base(34939), base(14071) + (34939 - 14071) * 0.42);
  return Math.floor(at34939 + (Math.min(x, 222260) - 34939) * 0.42 + Math.max(0, x - 222260) * 0.45);
}

export function wageTax(annual, klasse, careRate, isPrivate = false) {
  const x = taxableWage(annual, klasse, careRate, isPrivate);
  if (klasse === 3) return 2 * incomeTax(x / 2);
  if (klasse === 5 || klasse === 6) return class56Tax(x);
  return incomeTax(x);
}

// Free up to the threshold, then phased in at 11.9% of the excess (§§ 3, 4 SolzG)
export function solidaritySurcharge(tax, klasse) {
  const threshold = klasse === 3 ? 40700 : 20350;
  return tax <= threshold ? 0 : Math.min(tax * 0.055, (tax - threshold) * 0.119);
}

export function calcGermanNet(annual, { klasse = 1, childless = true, saxony = false, isPrivate = false, churchRate = 0 } = {}) {
  const care = careRates(childless, saxony);
  const lst = wageTax(annual, klasse, care.employee, isPrivate);
  const soli = solidaritySurcharge(lst, klasse);
  const church = lst * churchRate;
  const pension = Math.min(annual, BBG_PENSION) * RATES.pension;
  const unemployment = Math.min(annual, BBG_PENSION) * RATES.unemployment;
  const healthBase = isPrivate ? 0 : Math.min(annual, BBG_HEALTH);
  const health = healthBase * RATES.health;
  const nursing = healthBase * care.employee;
  const total = lst + soli + church + pension + unemployment + health + nursing;
  return { lst, soli, church, pension, unemployment, health, nursing, total, net: annual - total, employerHealth: health, employerNursing: healthBase * care.employer, careRate: care.employee, employerCareRate: care.employer };
}

// Lump-sum monthly net used for Kurzarbeitergeld (§§ 106, 153 SGB III), tax class I
export function kurzarbeitNet(monthlyGross) {
  const pay = Math.min(Math.round(monthlyGross / 20) * 20, BBG_PENSION / 12);
  const lst = wageTax(pay * 12, 1, careRates(false).employee);
  return pay * 0.8 - (lst + solidaritySurcharge(lst, 1)) / 12;
}

// Basis-Elterngeld (§ 2 BEEG)
export function elterngeldRate(net) {
  if (net < 1000) return Math.min(1, 0.67 + Math.floor((1000 - net) / 2) * 0.001);
  if (net > 1200) return Math.max(0.65, 0.67 - Math.floor((net - 1200) / 2) * 0.001);
  return 0.67;
}

export function calcElterngeld(net) {
  const counted = Math.min(net, 2770);
  return Math.min(1800, Math.max(300, counted * elterngeldRate(counted)));
}
