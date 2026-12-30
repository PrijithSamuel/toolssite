// CPF contribution and allocation rates from 1 January 2027 (CPF Board tables). Update every January.
export const OW_CEILING = 8000;

export const AGE_RATES = [
  { label: "55 & below", maxAge: 55, emp: 0.20, empr: 0.17 },
  { label: "Above 55–60", maxAge: 60, emp: 0.19, empr: 0.165 },
  { label: "Above 60–65", maxAge: 65, emp: 0.13, empr: 0.13 },
  { label: "Above 65–70", maxAge: 70, emp: 0.075, empr: 0.09 },
  { label: "Above 70", maxAge: Infinity, emp: 0.05, empr: 0.075 },
];

// Graduated employer and employee rates for new permanent residents
const PR1_RATES = [
  { maxAge: 60, emp: 0.05, empr: 0.04 },
  { maxAge: Infinity, emp: 0.05, empr: 0.035 },
];
const PR2_RATES = [
  { maxAge: 55, emp: 0.15, empr: 0.09 },
  { maxAge: 60, emp: 0.125, empr: 0.06 },
  { maxAge: 65, emp: 0.075, empr: 0.035 },
  { maxAge: Infinity, emp: 0.05, empr: 0.035 },
];

// Share of the total contribution. Above 55, "sa" goes to the Retirement Account.
const ALLOCATION = [
  { maxAge: 35, oa: 0.6217, sa: 0.1621, ma: 0.2162 },
  { maxAge: 45, oa: 0.5677, sa: 0.1891, ma: 0.2432 },
  { maxAge: 50, oa: 0.5136, sa: 0.2162, ma: 0.2702 },
  { maxAge: 55, oa: 0.4055, sa: 0.3108, ma: 0.2837 },
  { maxAge: 60, oa: 0.3382, sa: 0.3661, ma: 0.2957 },
  { maxAge: 65, oa: 0.1347, sa: 0.4615, ma: 0.4038 },
  { maxAge: 70, oa: 0.0607, sa: 0.3030, ma: 0.6363 },
  { maxAge: Infinity, oa: 0.08, sa: 0.08, ma: 0.84 },
];

const forAge = (list, age) => list.find((r) => age <= r.maxAge);
export const getAgeGroup = (age) => forAge(AGE_RATES, age);
export const getAllocation = (age) => forAge(ALLOCATION, age);

// Monthly CPF on ordinary wages. residency: "sc", "pr3", "pr2" or "pr1".
export function calcCPF(wage, age, residency = "sc") {
  const table = residency === "pr1" ? PR1_RATES : residency === "pr2" ? PR2_RATES : AGE_RATES;
  const { emp, empr } = forAge(table, age);
  let total = 0;
  let employee = 0;
  if (wage > 750) {
    const capped = Math.min(wage, OW_CEILING);
    total = capped * (emp + empr);
    employee = capped * emp;
  } else if (wage > 50) {
    // The employee share is phased in between S$500 and S$750
    employee = 3 * emp * Math.max(0, wage - 500);
    total = wage * empr + employee;
  }
  // CPF Board rounding: total to the nearest dollar, employee share rounded down
  total = Math.round(total + 1e-9);
  employee = Math.floor(employee + 1e-9);
  return { emp, empr, total, employee, employer: total - employee };
}
