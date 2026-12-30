// India rules for FY 2026-27, shared by the India tools. Recheck after each Budget.
// Tax: Finance Bill 2026 memorandum and Income-tax Act 2025. Wages: Code on Social Security 2020, section 2(88).

export const NEW_BANDS = [
  { from: 0, to: 400000, rate: 0 },
  { from: 400000, to: 800000, rate: 0.05 },
  { from: 800000, to: 1200000, rate: 0.10 },
  { from: 1200000, to: 1600000, rate: 0.15 },
  { from: 1600000, to: 2000000, rate: 0.20 },
  { from: 2000000, to: 2400000, rate: 0.25 },
  { from: 2400000, to: Infinity, rate: 0.30 },
];

export function oldBands(exemptLimit) {
  return [
    { from: 0, to: exemptLimit, rate: 0 },
    { from: exemptLimit, to: 500000, rate: 0.05 },
    { from: 500000, to: 1000000, rate: 0.20 },
    { from: 1000000, to: Infinity, rate: 0.30 },
  ];
}

// Surcharge on the tax, highest threshold first
export const NEW_SURCHARGE = [
  { above: 20000000, rate: 0.25 },
  { above: 10000000, rate: 0.15 },
  { above: 5000000, rate: 0.10 },
];
export const OLD_SURCHARGE = [{ above: 50000000, rate: 0.37 }, ...NEW_SURCHARGE];

export function bandTax(taxable, bands) {
  let tax = 0;
  for (const b of bands) {
    if (taxable <= b.from) break;
    tax += (Math.min(taxable, b.to) - b.from) * b.rate;
  }
  return tax;
}

// Marginal relief: just above a threshold, tax plus surcharge can't rise by more than the income above it.
export function taxWithSurcharge(taxable, bands, surcharge) {
  const tax = bandTax(taxable, bands);
  const step = surcharge.find((x) => taxable > x.above);
  if (!step) return tax;
  return Math.min(tax * (1 + step.rate), taxWithSurcharge(step.above, bands, surcharge) + taxable - step.above);
}

export const EPF_WAGE_CEILING = 25000; // monthly, from 17 September 2026

// Labour Codes: allowances above 50% of total pay (without gratuity) are added back to wages.
export function statutoryWages(basic, totalPay) {
  return Math.max(basic, totalPay * 0.5);
}
