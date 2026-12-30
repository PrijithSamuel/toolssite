// Personal income tax from 1 April 2025: Inland Revenue (Amendment) Act No. 2 of 2025, IRD notice PN/IT/2025-01.
export const PERSONAL_RELIEF = 1800000;
export const TAX_BANDS = [
  { size: 1000000, rate: 0.06, label: "First Rs.1,000,000 of taxable income" },
  { size: 500000, rate: 0.18, label: "Next Rs.500,000" },
  { size: 500000, rate: 0.24, label: "Next Rs.500,000" },
  { size: 500000, rate: 0.3, label: "Next Rs.500,000" },
  { size: Infinity, rate: 0.36, label: "Balance" },
];

export function calcIncomeTax(annualIncome, reliefs = 0) {
  const taxable = Math.max(0, annualIncome - reliefs - PERSONAL_RELIEF);
  const rows = [];
  let left = taxable;
  for (const b of TAX_BANDS) {
    if (left <= 0) break;
    const amount = Math.min(left, b.size);
    rows.push({ label: b.label, rate: b.rate, amount, tax: amount * b.rate });
    left -= amount;
  }
  return { taxable, rows, tax: rows.reduce((sum, r) => sum + r.tax, 0), marginalRate: rows.length ? rows[rows.length - 1].rate : 0 };
}

// Western Province rates for land and buildings
export function calcStampDuty(value, type) {
  if (type === "mortgage") return [{ label: "0.1% of the loan", amount: value * 0.001 }];
  const { first, rest } = type === "gift" ? { first: 50000, rest: 0.02 } : { first: 100000, rest: 0.04 };
  const rows = [{ label: `3% on first Rs.${Math.min(value, first).toLocaleString("en-LK")}`, amount: Math.min(value, first) * 0.03 }];
  if (value > first) rows.push({ label: `${rest * 100}% on the balance`, amount: (value - first) * rest });
  return rows;
}

// Luxury tax: rate on the part of the CIF value above the threshold
export const VEHICLE_TYPES = [
  { val: "petrol", label: "Petrol", unit: "cc", threshold: 5000000, rate: 1 },
  { val: "diesel", label: "Diesel", unit: "cc", threshold: 5000000, rate: 1.2 },
  { val: "petrolHybrid", label: "Petrol hybrid", unit: "cc", threshold: 5500000, rate: 0.8 },
  { val: "dieselHybrid", label: "Diesel hybrid", unit: "cc", threshold: 5500000, rate: 0.9 },
  { val: "electric", label: "Electric", unit: "kW", threshold: 6000000, rate: 0.6 },
];

export function calcVehicleTax({ cif, typeVal, capacity, exciseRate, surcharge }) {
  const type = VEHICLE_TYPES.find((t) => t.val === typeVal);
  const cid = cif * 0.3;
  const extra = surcharge ? cid * 0.5 : 0;
  const excise = capacity * exciseRate;
  const base = cif * 1.1 + cid + extra + excise;
  const vat = base * 0.18;
  const sscl = base * 0.025;
  const luxury = Math.max(0, cif - type.threshold) * type.rate;
  const total = cid + extra + excise + vat + sscl + luxury;
  return { type, cid, extra, excise, vat, sscl, luxury, total, landed: cif + total };
}
