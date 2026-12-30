// 2027 figures from the Belastingdienst, for people below state pension age. Update every January.
export const BAND_1 = 39337;
export const BAND_2 = 80819;
export const BOX1_LABEL = "35,84% / 38,02% / 49,50%";

export function calcBox1Tax(taxable) {
  const x = Math.max(0, taxable);
  return Math.min(x, BAND_1) * 0.3584
    + Math.max(0, Math.min(x, BAND_2) - BAND_1) * 0.3802
    + Math.max(0, x - BAND_2) * 0.495;
}

export function calcAHK(income) {
  if (income <= 30910) return 3164;
  if (income >= BAND_2) return 0;
  return Math.max(0, 3164 - (income - 30910) * 0.0634);
}

export function calcArbeidskorting(income) {
  if (income <= 0) return 0;
  if (income <= 12438) return income * 0.08273;
  if (income <= 26865) return 1029 + (income - 12438) * 0.30297;
  if (income <= 47784) return 5400 + (income - 26865) * 0.01869;
  return Math.max(0, 5791 - (income - 47784) * 0.0651);
}

// Expat scheme (formerly the 30% ruling)
export const EXPAT_GROUPS = {
  new: { label: "2025 or later", rate: 0.27, norm: 53887, youngNorm: 40961 },
  y2024: { label: "During 2024", rate: 0.27, norm: 49262, youngNorm: 37446 },
  old: { label: "Before 2024", rate: 0.3, norm: 49262, youngNorm: 37446 },
};
export const EXPAT_SALARY_CAP = 273000;

// The taxed salary, without the tax-free part, has to stay above the salary norm.
export function expatAllowance(gross, group = "new", young = false) {
  const { rate, norm, youngNorm } = EXPAT_GROUPS[group];
  const max = Math.min(gross, EXPAT_SALARY_CAP) * rate;
  return Math.max(0, Math.min(max, gross - (young ? youngNorm : norm)));
}

export function calcDutchNet(gross, allowance = 0) {
  const taxable = gross - allowance;
  const grossTax = calcBox1Tax(taxable);
  const ahk = calcAHK(taxable);
  const ak = calcArbeidskorting(taxable);
  const tax = Math.max(0, grossTax - ahk - ak);
  return { taxable, grossTax, ahk, ak, tax, net: gross - tax };
}

export const ZELFSTANDIGENAFTREK = 900;
export const MKB_RATE = 0.127;
export const ZVW_RATE = 0.0502;
export const ZVW_MAX_INCOME = 82543;

export function calcZzp(profit, meetsHours) {
  const deduction = meetsHours ? Math.min(profit, ZELFSTANDIGENAFTREK) : 0;
  const mkb = (profit - deduction) * MKB_RATE;
  const taxable = profit - deduction - mkb;
  const grossTax = calcBox1Tax(taxable);
  const ahk = calcAHK(taxable);
  const ak = calcArbeidskorting(profit); // based on profit before the deductions
  const tax = Math.max(0, grossTax - ahk - ak);
  const zvw = Math.min(taxable, ZVW_MAX_INCOME) * ZVW_RATE;
  return { deduction, mkb, taxable, grossTax, ahk, ak, tax, zvw, net: profit - tax - zvw };
}
