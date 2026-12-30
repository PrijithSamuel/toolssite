// 2027 payroll figures. Update every January.
// Federal, CPP, EI and all provinces except Quebec: CRA T4032 and T4127, effective January 1, 2027.
// Quebec brackets and amounts: Finances Quebec, "Parameters of the Personal Income Tax System for 2027".
export const TAX_YEAR = 2027;

function bands(thresholds, rates) {
  return rates.map((rate, i) => ({ from: thresholds[i], to: thresholds[i + 1] ?? Infinity, rate }));
}

export const FED_BANDS = bands([0, 60044, 120088, 186157, 265203], [0.14, 0.205, 0.26, 0.29, 0.33]);
export const FED_BPA_MAX = 16879;
export const FED_BPA_MIN = 15214;
const CANADA_EMPLOYMENT_AMOUNT = 1540;
const QUEBEC_ABATEMENT = 0.165;

export const CPP = {
  exemption: 3500, ympe: 76700, yampe: 87400,
  baseRate: 0.0475, addRate: 0.01, rate: 0.0575, rate2: 0.04,
  qppBaseRate: 0.053, qppRate: 0.063,
  maxBenefitMonthly65: 1578.42,
};
const EI = { rate: 0.0164, max: 1161.12, qcRate: 0.0129, qcMax: 913.32 };
const QPIP = { rate: 0.0043, max: 455.8 };
export const RRSP_LIMIT = 35390;

export const PROVINCES = [
  { code: "ON", name: "Ontario", bpa: 13261, bands: bands([0, 55023, 110049, 150000, 220000], [0.0505, 0.0915, 0.1116, 0.1216, 0.1316]) },
  { code: "BC", name: "British Columbia", bpa: 13216, bands: bands([0, 50363, 100728, 115648, 140430, 190405, 265545], [0.056, 0.077, 0.105, 0.1229, 0.147, 0.168, 0.205]) },
  { code: "AB", name: "Alberta", bpa: 23225, bands: bands([0, 62424, 157344, 188813, 251750, 377625], [0.08, 0.10, 0.12, 0.13, 0.14, 0.15]) },
  { code: "QC", name: "Quebec", bpa: 19549, bands: bands([0, 56055, 112105, 136410], [0.14, 0.19, 0.24, 0.2575]) },
  { code: "MB", name: "Manitoba", bpa: 15780, bands: bands([0, 47000, 100000], [0.108, 0.1275, 0.174]) },
  { code: "SK", name: "Saskatchewan", bpa: 21411, bands: bands([0, 55950, 159856], [0.105, 0.125, 0.145]) },
  { code: "NS", name: "Nova Scotia", bpa: 12350, bands: bands([0, 32080, 64160, 100827, 162624], [0.0879, 0.1495, 0.1667, 0.175, 0.21]) },
  { code: "NB", name: "New Brunswick", bpa: 14019, bands: bands([0, 53693, 107388, 198902], [0.094, 0.14, 0.16, 0.195]) },
  { code: "NL", name: "Newfoundland & Labrador", bpa: 15495, bands: bands([0, 46152, 92303, 164792, 230710, 294734, 589469, 1178938], [0.087, 0.145, 0.158, 0.178, 0.198, 0.208, 0.213, 0.218]) },
  { code: "PE", name: "Prince Edward Island", bpa: 15000, bands: bands([0, 33928, 65820, 106890, 142520, 200000], [0.095, 0.1347, 0.166, 0.1762, 0.19, 0.20]) },
  { code: "YT", name: "Yukon", bpa: FED_BPA_MAX, bands: bands([0, 60044, 120088, 186157, 500000], [0.064, 0.09, 0.109, 0.128, 0.15]) },
  { code: "NT", name: "Northwest Territories", bpa: 18672, bands: bands([0, 54381, 108765, 176827], [0.059, 0.086, 0.122, 0.1405]) },
  { code: "NU", name: "Nunavut", bpa: 20170, bands: bands([0, 57252, 114503, 186156], [0.04, 0.07, 0.09, 0.115]) },
];

function bandTax(income, list) {
  return list.reduce((tax, b) => (income > b.from ? tax + (Math.min(income, b.to) - b.from) * b.rate : tax), 0);
}

function rateAt(income, list) {
  return (list.findLast((b) => income > b.from) ?? list[0]).rate;
}

function federalBPA(netIncome) {
  const start = FED_BANDS[3].from;
  const end = FED_BANDS[4].from;
  if (netIncome <= start) return FED_BPA_MAX;
  if (netIncome >= end) return FED_BPA_MIN;
  return FED_BPA_MAX - (netIncome - start) * ((FED_BPA_MAX - FED_BPA_MIN) / (end - start));
}

function provincialBPA(province, netIncome) {
  if (province.code === "YT") return federalBPA(netIncome);
  if (province.code === "MB") return province.bpa * Math.min(1, Math.max(0, (400000 - netIncome) / 200000));
  return province.bpa;
}

function ontarioHealthPremium(taxable) {
  if (taxable <= 20000) return 0;
  if (taxable <= 36000) return Math.min(300, 0.06 * (taxable - 20000));
  if (taxable <= 48000) return Math.min(450, 300 + 0.06 * (taxable - 36000));
  if (taxable <= 72000) return Math.min(600, 450 + 0.25 * (taxable - 48000));
  if (taxable <= 200000) return Math.min(750, 600 + 0.25 * (taxable - 72000));
  return Math.min(900, 750 + 0.25 * (taxable - 200000));
}

function ontarioSurtax(basicTax) {
  return Math.max(0, basicTax - 5940) * 0.2 + Math.max(0, basicTax - 7603) * 0.36;
}

// Employment income only. `deduction` is any extra deduction from income, such as an RRSP contribution.
export function calcCanadaTax(income, provinceCode, deduction = 0) {
  const province = PROVINCES.find((p) => p.code === provinceCode) ?? PROVINCES[0];
  const isQC = province.code === "QC";

  const pensionable = Math.max(0, Math.min(income, CPP.ympe) - CPP.exemption);
  const cppBase = pensionable * (isQC ? CPP.qppBaseRate : CPP.baseRate);
  const cppAdditional = pensionable * CPP.addRate;
  const cpp2 = Math.max(0, Math.min(income, CPP.yampe) - CPP.ympe) * CPP.rate2;
  const ei = isQC ? Math.min(EI.qcMax, income * EI.qcRate) : Math.min(EI.max, income * EI.rate);
  const qpip = isQC ? Math.min(QPIP.max, income * QPIP.rate) : 0;

  // The base contribution earns a credit; the additional contributions are deducted from income.
  const taxable = Math.max(0, income - cppAdditional - cpp2 - deduction);

  const employmentAmount = Math.min(CANADA_EMPLOYMENT_AMOUNT, income);
  const fedCredits = (federalBPA(taxable) + cppBase + ei + qpip + employmentAmount) * FED_BANDS[0].rate;
  let fedTax = Math.max(0, bandTax(taxable, FED_BANDS) - fedCredits);
  if (isQC) fedTax *= 1 - QUEBEC_ABATEMENT;

  // Quebec: deduction for workers is 6% of earnings up to $1,495; QPP and EI earn no separate provincial credit.
  const provTaxable = isQC ? Math.max(0, taxable - Math.min(1495, income * 0.06)) : taxable;
  let creditBase = provincialBPA(province, taxable);
  if (!isQC) creditBase += cppBase + ei;
  if (province.code === "YT") creditBase += employmentAmount;
  let provTax = Math.max(0, bandTax(provTaxable, province.bands) - creditBase * province.bands[0].rate);

  let surtaxFactor = 1;
  if (province.code === "ON") {
    if (provTax > 5940) surtaxFactor += 0.2;
    if (provTax > 7603) surtaxFactor += 0.36;
    const withSurtax = provTax + ontarioSurtax(provTax);
    const reduction = Math.min(withSurtax, Math.max(0, 2 * 306 - withSurtax));
    provTax = withSurtax - reduction + ontarioHealthPremium(taxable);
  }
  if (province.code === "BC") {
    provTax -= Math.min(provTax, Math.max(0, Math.min(690, 690 - (taxable - 25570) * 0.0356)));
  }

  const cpp = cppBase + cppAdditional + cpp2;
  const total = fedTax + provTax + cpp + ei + qpip;
  const marginalRate = rateAt(taxable, FED_BANDS) * (isQC ? 1 - QUEBEC_ABATEMENT : 1) + rateAt(provTaxable, province.bands) * surtaxFactor;
  return { province, fedTax, provTax, cpp, ei, qpip, total, net: income - total, marginalRate };
}
