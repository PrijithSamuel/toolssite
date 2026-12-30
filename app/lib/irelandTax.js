// 2027 figures from Budget 2027. Update every January.
export const PAYE_2027 = {
  single: { band: 46500, credits: 4250 }, // personal 2,125 + employee 2,125
  married: { band: 55500, credits: 6375 }, // one earner: married 4,250 + employee 2,125
};

export const USC_EXEMPT_LIMIT = 13000;
export const USC_BANDS = [
  { from: 0, to: 12012, rate: 0.5, label: "0.5% on first €12,012" },
  { from: 12012, to: 30300, rate: 2, label: "2% on €12,013 – €30,300" },
  { from: 30300, to: 70044, rate: 3, label: "3% on €30,301 – €70,044" },
  { from: 70044, to: Infinity, rate: 8, label: "8% on balance above €70,044" },
];

export function calcUSC(income, bands = USC_BANDS) {
  if (income <= USC_EXEMPT_LIMIT) return { total: 0, rows: [] };
  const rows = bands.filter((b) => income > b.from).map((b) => {
    const taxable = Math.min(income, b.to) - b.from;
    return { label: b.label, rate: b.rate, taxable, tax: taxable * (b.rate / 100) };
  });
  return { total: rows.reduce((sum, r) => sum + r.tax, 0), rows };
}

// Class A employee PRSI: 4.35% from January to September 2027, 4.5% from October.
export const PRSI_WEEKLY_THRESHOLD = 352;
export const PRSI_RATE = (4.35 * 9 + 4.5 * 3) / 12 / 100;

export function calcPRSI(income) {
  const weekly = income / 52;
  if (weekly <= PRSI_WEEKLY_THRESHOLD) return 0;
  // Credit of up to €12 a week, reduced by one-sixth of weekly earnings above the threshold
  const credit = Math.max(0, 12 - (weekly - PRSI_WEEKLY_THRESHOLD) / 6);
  return Math.max(0, income * PRSI_RATE - credit * 52);
}

export function calcPAYE(income, status) {
  const { band, credits } = PAYE_2027[status];
  return Math.max(0, Math.min(income, band) * 0.2 + Math.max(0, income - band) * 0.4 - credits);
}

// Residential stamp duty for documents executed on or after 2 October 2024 (Revenue)
export function residentialStampDuty(price) {
  return [
    { label: "1% on first €1,000,000", from: 0, to: 1000000, rate: 0.01 },
    { label: "2% on €1,000,001 – €1,500,000", from: 1000000, to: 1500000, rate: 0.02 },
    { label: "6% on balance above €1,500,000", from: 1500000, to: Infinity, rate: 0.06 },
  ].filter((b) => price > b.from).map((b) => ({ label: b.label, amount: (Math.min(price, b.to) - b.from) * b.rate }));
}
