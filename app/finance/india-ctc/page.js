"use client";
import { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import FAQ from "../../components/FAQ";

function fmt(n) { return Math.round(n).toLocaleString("en-IN"); }
function fmtDec(n, d = 1) { return n.toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: d }); }

const NEW_BANDS = [
  { from: 0, to: 400000, rate: 0 },
  { from: 400000, to: 800000, rate: 0.05 },
  { from: 800000, to: 1200000, rate: 0.10 },
  { from: 1200000, to: 1600000, rate: 0.15 },
  { from: 1600000, to: 2000000, rate: 0.20 },
  { from: 2000000, to: 2400000, rate: 0.25 },
  { from: 2400000, to: Infinity, rate: 0.30 },
];

const GRATUITY_RATE = 0.0481; // 15/26 of a month's wages for each year

// Surcharge on the tax, new regime, highest threshold first (Finance Bill 2026 memorandum)
const SURCHARGE = [
  { above: 20000000, rate: 0.25 },
  { above: 10000000, rate: 0.15 },
  { above: 5000000, rate: 0.10 },
];

function slabTax(taxable) {
  let tax = 0;
  for (const b of NEW_BANDS) {
    if (taxable <= b.from) break;
    tax += (Math.min(taxable, b.to) - b.from) * b.rate;
  }
  return tax;
}

// Marginal relief: just above a threshold, tax plus surcharge can't rise by more than the income above it.
function taxWithSurcharge(taxable) {
  const tax = slabTax(taxable);
  const step = SURCHARGE.find((x) => taxable > x.above);
  if (!step) return tax;
  return Math.min(tax * (1 + step.rate), taxWithSurcharge(step.above) + taxable - step.above);
}

function calcNewTax(grossIncome) {
  const taxable = Math.max(0, grossIncome - 75000);
  let tax = taxWithSurcharge(taxable);
  // Taxable income up to ₹12 lakh: full rebate. Just above it, marginal relief caps tax at the excess over ₹12 lakh.
  const rebate = taxable <= 1200000 ? Math.min(tax, 60000) : Math.max(0, tax - (taxable - 1200000));
  tax = Math.max(0, tax - rebate);
  return Math.round(tax * 1.04);
}

const card = { background: "white", border: "0.5px solid #E0E7FF", borderRadius: "12px", padding: "24px", marginTop: "24px" };
const h2 = { fontSize: "18px", fontWeight: "600", color: "#1E1B4B", marginBottom: "10px" };
const h3 = { fontSize: "15px", fontWeight: "600", color: "#1E1B4B", margin: "18px 0 8px" };
const text = { fontSize: "14px", color: "#4B5563", lineHeight: "1.75", marginBottom: "10px" };
const small = { fontSize: "12px", color: "#6B7280", lineHeight: "1.7", margin: "10px 0 0" };
const link = { color: "#4F46E5", textDecoration: "underline" };
const th = { textAlign: "left", padding: "8px 10px", fontSize: "12px", color: "#6B7280", borderBottom: "1px solid #E0E7FF" };
const td = { padding: "8px 10px", fontSize: "13px", color: "#374151", borderBottom: "0.5px solid #F3F4F6" };

// Calculator results with basic at 50% of CTC and HRA at 50% of basic. Recheck when the tax bands or EPF ceiling change.
const SAMPLE_ROWS = [
  ["Basic pay", "₹6,00,000", "₹7,50,000"],
  ["HRA", "₹3,00,000", "₹3,75,000"],
  ["Special allowance", "₹2,35,140", "₹3,02,925"],
  ["Employer EPF (not paid monthly)", "₹36,000", "₹36,000"],
  ["Gratuity (not paid monthly)", "₹28,860", "₹36,075"],
  ["Gross salary for the year", "₹11,35,140", "₹14,27,925", true],
  ["Your EPF contribution", "−₹36,000", "−₹36,000"],
  ["Professional tax", "−₹2,400", "−₹2,400"],
  ["Income tax and cess", "₹0", "−₹86,256"],
  ["In-hand for the year", "₹10,96,740", "₹13,03,269", true],
  ["In-hand per month", "₹91,395", "₹1,08,606", true],
];

const FAQS = [
  { q: "What is the difference between CTC and in-hand salary?", a: "CTC (cost to company) is everything your employer spends on you in a year. It includes the employer's EPF contribution and money set aside for gratuity, which you do not receive each month. In-hand salary is what reaches your bank account after your own EPF contribution, professional tax and income tax." },
  { q: "Why is there no income tax on a ₹12 lakh CTC?", a: "Under the new regime, a resident pays no tax when taxable income is ₹12 lakh or less, because a rebate of up to ₹60,000 cancels the tax. Salaried people also get a ₹75,000 standard deduction first. That means a gross salary of up to ₹12.75 lakh can be tax-free if you have no other income." },
  { q: "How much EPF is deducted from my salary?", a: "The calculator uses 12% of your wages, up to ₹3,000 a month. Wages here means basic pay, or half of your total pay if that is higher. That limit is 12% of the ₹25,000 wage ceiling, which has applied since 17 September 2026." },
  { q: "Does basic pay have to be 50% of my salary?", a: "Under the Labour Codes, if allowances other than basic pay, dearness allowance and retaining allowance are more than 50% of your total pay, the extra is added back to wages when EPF and gratuity are worked out. For example, if you earn ₹60,000 a month with ₹20,000 basic pay, your wages count as ₹30,000. The calculator makes this adjustment for you, and treats everything except basic pay and gratuity as allowances." },
  { q: "Can I claim HRA in the new tax regime?", a: "No. The HRA exemption is not available in the new regime, so HRA is taxed like the rest of your salary. It is available in the old regime if you meet the conditions." },
  { q: "How much is professional tax?", a: "It depends on your state, and the Constitution limits it to ₹2,500 a year. The calculator uses ₹200 a month, or ₹2,400 a year, so your payslip may differ slightly." },
  { q: "Is there extra tax on high salaries?", a: "Yes. A surcharge is added to the income tax when taxable income is above ₹50 lakh. In the new regime it adds 10% to your tax if your taxable income is above ₹50 lakh, 15% if it is above ₹1 crore and 25% if it is above ₹2 crore. Marginal relief limits the increase just above each threshold. The calculator includes both." },
  { q: "Do I get the gratuity part of my CTC?", a: "Not as monthly pay. It is paid when you leave, usually if you have completed five years of service. Fixed-term employees qualify after one year. It is worked out as 15 days' wages for each completed year." },
];

export default function IndiaCTC() {
  const [ctcInput, setCTCInput] = useState("1200000");
  const [basicPct, setBasicPct] = useState("40");
  const [hraPct, setHraPct] = useState("50");

  const ctc = parseFloat(ctcInput) || 0;
  const bPct = parseFloat(basicPct) / 100 || 0.40;
  const hPct = parseFloat(hraPct) / 100 || 0.50;

  const annualBasic = ctc * bPct;
  const monthlyBasic = annualBasic / 12;
  const annualHRA = annualBasic * hPct;

  // Labour Codes: allowances above 50% of total pay (CTC without gratuity) are added back to wages.
  // Gratuity is 4.81% of those wages, so wages = 50% × (CTC − 4.81% × wages), solved for wages.
  const annualWages = Math.max(annualBasic, (ctc * 0.5) / (1 + 0.5 * GRATUITY_RATE));
  const monthlyWages = annualWages / 12;
  const wagesAdjusted = annualWages > annualBasic;

  // EPF: 12% of wages, capped at ₹3000/month above the ₹25000 wage ceiling (from 17 September 2026)
  const monthlyEPFEmployee = Math.min(monthlyWages, 25000) * 0.12;
  const monthlyEPFEmployer = monthlyEPFEmployee;
  const annualEPFEmployee = monthlyEPFEmployee * 12;
  const annualEPFEmployer = monthlyEPFEmployer * 12;

  // Gratuity (employer): 15 days' wages a year
  const annualGratuity = annualWages * GRATUITY_RATE;

  // Special allowance = CTC - basic - HRA - EPF employer - gratuity
  const annualSpecialAllowance = Math.max(0, ctc - annualBasic - annualHRA - annualEPFEmployer - annualGratuity);

  // Gross salary (employee-visible part)
  const annualGross = annualBasic + annualHRA + annualSpecialAllowance;
  const monthlyGross = annualGross / 12;

  // Deductions from in-hand
  const profTax = 200 * 12; // ₹200/month
  // Employee EPF is not deductible under the new regime
  const annualIncomeTax = calcNewTax(annualGross);
  const totalAnnualDeductions = annualEPFEmployee + profTax + annualIncomeTax;

  const annualInHand = annualGross - totalAnnualDeductions;
  const monthlyInHand = annualInHand / 12;

  const effectivePct = ctc > 0 ? (annualInHand / ctc * 100) : 0;

  return (
    <main className="min-h-screen" style={{ background: "#F5F3FF" }}>
      <Header breadcrumbs={[{ label: "Finance", href: "/finance" }, { label: "CTC to In-Hand Calculator" }]} />
      <div style={{ maxWidth: "760px", margin: "0 auto", padding: "32px 24px" }}>
        <div style={{ marginBottom: "20px" }}>
          <h1 style={{ fontSize: "26px", fontWeight: "600", color: "#1E1B4B", marginBottom: "4px" }}>CTC to In-Hand Salary Calculator India</h1>
          <p style={{ fontSize: "14px", color: "#6B7280" }}>Convert your CTC offer to actual monthly take-home — EPF, Professional Tax and Income Tax (New Regime).</p>
        </div>

        <div style={{ background: "white", border: "0.5px solid #E0E7FF", borderRadius: "12px", padding: "24px", marginBottom: "16px" }}>
          <div style={{ marginBottom: "16px" }}>
            <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "5px" }}>Annual CTC (₹)</label>
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "#6B7280" }}>₹</span>
              <input type="number" value={ctcInput} onChange={(e) => setCTCInput(e.target.value)} style={{ width: "100%", border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "13px 12px 13px 28px", outline: "none", background: "white", fontSize: "22px", fontWeight: "700", boxSizing: "border-box" }} />
            </div>
            {ctc > 0 && <div style={{ fontSize: "11px", color: "#9CA3AF", marginTop: "3px" }}>= ₹{fmtDec(ctc / 100000)} Lakh per annum</div>}
            <div style={{ display: "flex", gap: "6px", marginTop: "8px" }}>
              {[600000, 1000000, 1500000, 2000000, 3000000].map((v) => (
                <button key={v} onClick={() => setCTCInput(String(v))} style={{ padding: "4px 10px", borderRadius: "6px", border: "0.5px solid #C7D2FE", background: "white", color: "#374151", fontSize: "11px", cursor: "pointer" }}>
                  ₹{v >= 100000 ? `${v / 100000}L` : v}
                </button>
              ))}
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            <div>
              <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "5px" }}>Basic Salary % of CTC (usually 35–50%)</label>
              <div style={{ position: "relative" }}>
                <input type="number" value={basicPct} onChange={(e) => setBasicPct(e.target.value)} style={{ width: "100%", border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "10px 30px 10px 12px", outline: "none", background: "white", fontSize: "16px", boxSizing: "border-box" }} />
                <span style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", color: "#6B7280" }}>%</span>
              </div>
            </div>
            <div>
              <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "5px" }}>HRA % of Basic (usually 40–50%)</label>
              <div style={{ position: "relative" }}>
                <input type="number" value={hraPct} onChange={(e) => setHraPct(e.target.value)} style={{ width: "100%", border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "10px 30px 10px 12px", outline: "none", background: "white", fontSize: "16px", boxSizing: "border-box" }} />
                <span style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", color: "#6B7280" }}>%</span>
              </div>
            </div>
          </div>
        </div>

        {ctc > 0 && (
          <>
            <div style={{ background: "#EEF2FF", border: "0.5px solid #C7D2FE", borderRadius: "12px", padding: "24px", marginBottom: "16px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                <div>
                  <div style={{ fontSize: "11px", color: "#6366F1", fontWeight: "600", marginBottom: "4px", textTransform: "uppercase" }}>Monthly In-Hand Salary</div>
                  <div style={{ fontSize: "40px", fontWeight: "700", color: "#4F46E5" }}>₹{fmt(monthlyInHand)}</div>
                  <div style={{ fontSize: "12px", color: "#9CA3AF" }}>Annual: ₹{fmt(annualInHand)} ({fmtDec(effectivePct)}% of CTC)</div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                  <div style={{ background: "white", borderRadius: "8px", padding: "10px", textAlign: "center" }}>
                    <div style={{ fontSize: "10px", color: "#9CA3AF" }}>Monthly Gross</div>
                    <div style={{ fontSize: "15px", fontWeight: "700", color: "#374151" }}>₹{fmt(monthlyGross)}</div>
                  </div>
                  <div style={{ background: "white", borderRadius: "8px", padding: "10px", textAlign: "center" }}>
                    <div style={{ fontSize: "10px", color: "#9CA3AF" }}>Monthly Tax</div>
                    <div style={{ fontSize: "15px", fontWeight: "700", color: "#EF4444" }}>₹{fmt(annualIncomeTax / 12)}</div>
                  </div>
                  <div style={{ background: "white", borderRadius: "8px", padding: "10px", textAlign: "center" }}>
                    <div style={{ fontSize: "10px", color: "#9CA3AF" }}>Monthly EPF</div>
                    <div style={{ fontSize: "15px", fontWeight: "700", color: "#6366F1" }}>₹{fmt(monthlyEPFEmployee)}</div>
                  </div>
                  <div style={{ background: "white", borderRadius: "8px", padding: "10px", textAlign: "center" }}>
                    <div style={{ fontSize: "10px", color: "#9CA3AF" }}>Prof. Tax</div>
                    <div style={{ fontSize: "15px", fontWeight: "700", color: "#374151" }}>₹200</div>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "16px" }}>
              {/* CTC breakdown */}
              <div style={{ background: "white", border: "0.5px solid #E0E7FF", borderRadius: "12px", overflow: "hidden" }}>
                <div style={{ padding: "12px 16px", borderBottom: "0.5px solid #E0E7FF", fontSize: "13px", fontWeight: "700", color: "#374151" }}>CTC Breakdown (Annual)</div>
                {[
                  { label: "Basic Salary", val: annualBasic, pct: annualBasic / ctc * 100 },
                  { label: "HRA", val: annualHRA, pct: annualHRA / ctc * 100 },
                  { label: "Special Allowance", val: annualSpecialAllowance, pct: annualSpecialAllowance / ctc * 100 },
                  { label: "EPF (employer, 12%)", val: annualEPFEmployer, pct: annualEPFEmployer / ctc * 100 },
                  { label: "Gratuity (4.81% of wages)", val: annualGratuity, pct: annualGratuity / ctc * 100 },
                  { label: "Total CTC", val: ctc, pct: 100, bold: true },
                ].map((r) => (
                  <div key={r.label} style={{ padding: "8px 16px", borderBottom: "0.5px solid #F3F4F6", display: "flex", justifyContent: "space-between", fontSize: "12px" }}>
                    <span style={{ color: "#374151" }}>{r.label}</span>
                    <span style={{ fontWeight: r.bold ? "700" : "400", color: r.bold ? "#4F46E5" : "#374151" }}>₹{fmt(r.val)} <span style={{ color: "#9CA3AF", fontSize: "10px" }}>({fmtDec(r.pct, 0)}%)</span></span>
                  </div>
                ))}
              </div>

              {/* Monthly deductions */}
              <div style={{ background: "white", border: "0.5px solid #E0E7FF", borderRadius: "12px", overflow: "hidden" }}>
                <div style={{ padding: "12px 16px", borderBottom: "0.5px solid #E0E7FF", fontSize: "13px", fontWeight: "700", color: "#374151" }}>Monthly In-Hand Working</div>
                {[
                  { label: "Monthly Gross", val: monthlyGross, color: "#374151", bold: true },
                  { label: "− EPF Employee (12%)", val: monthlyEPFEmployee, color: "#6366F1" },
                  { label: "− Professional Tax", val: 200, color: "#374151" },
                  { label: "− Income Tax (new regime)", val: annualIncomeTax / 12, color: "#EF4444" },
                  { label: "= Monthly In-Hand", val: monthlyInHand, color: "#4F46E5", bold: true },
                ].map((r) => (
                  <div key={r.label} style={{ padding: "8px 16px", borderBottom: "0.5px solid #F3F4F6", display: "flex", justifyContent: "space-between", fontSize: "12px" }}>
                    <span style={{ color: "#374151" }}>{r.label}</span>
                    <span style={{ fontWeight: r.bold ? "700" : "400", color: r.color }}>₹{fmt(r.val)}</span>
                  </div>
                ))}
              </div>
            </div>

            {wagesAdjusted && (
              <div style={{ background: "#FFFBEB", border: "0.5px solid #FDE68A", borderRadius: "10px", padding: "12px 16px", marginBottom: "16px", fontSize: "12px", color: "#92400E", lineHeight: "1.6" }}>
                Your basic pay is ₹{fmt(monthlyBasic)} a month, which is less than 50% of your total pay. Under the Labour Codes, EPF and gratuity are worked out on ₹{fmt(monthlyWages)} a month instead.
              </div>
            )}

            <div style={{ background: "#EEF2FF", border: "0.5px solid #C7D2FE", borderRadius: "10px", padding: "12px 16px", fontSize: "11px", color: "#6B7280" }}>
              ⚠️ Assumes New Tax Regime (FY 2026-27). EPF is capped at ₹3,000/month if wages exceed ₹25,000, the wage ceiling since 17 September 2026; some employers contribute on higher wages instead. Tax includes the surcharge on taxable income above ₹50 lakh. Professional Tax varies by state (₹200/month used). Actual in-hand depends on employer structure, perks and exact tax declaration. Gratuity and EPF employer contributions are part of CTC but not received as monthly salary.
            </div>
          </>
        )}

        <section style={card}>
          <h2 style={h2}>Sample salary breakdown: ₹12 lakh and ₹15 lakh CTC</h2>
          <p style={text}>Both examples use basic pay at 50% of CTC, HRA at 50% of basic pay and the new tax regime for FY 2026-27. To see them in the calculator, enter the CTC and change the basic salary to 50%.</p>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead><tr><th style={th}>Part of the salary</th><th style={{ ...th, textAlign: "right" }}>₹12 lakh CTC</th><th style={{ ...th, textAlign: "right" }}>₹15 lakh CTC</th></tr></thead>
              <tbody>
                {SAMPLE_ROWS.map(([label, a, b, bold]) => (
                  <tr key={label}><td style={{ ...td, fontWeight: bold ? "700" : "400" }}>{label}</td><td style={{ ...td, textAlign: "right", fontWeight: bold ? "700" : "400" }}>{a}</td><td style={{ ...td, textAlign: "right", fontWeight: bold ? "700" : "400" }}>{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3 style={h3}>How the tax on ₹15 lakh is worked out</h3>
          <p style={text}>The gross salary of ₹14,27,925 minus the ₹75,000 standard deduction leaves ₹13,52,925 of taxable income. The first ₹4 lakh is tax-free, the next ₹4 lakh is taxed at 5% (₹20,000), the next ₹4 lakh at 10% (₹40,000) and the remaining ₹1,52,925 at 15% (₹22,939). That makes ₹82,939. Adding the 4% cess gives ₹86,256.</p>
          <p style={small}>
            EPF uses the ₹25,000 wage ceiling for a full 12 months. The ceiling was ₹15,000 until 16 September 2026, so your total for this financial year may differ. Sources:{" "}
            <a style={link} href="https://egazette.gov.in/WriteReadData/2025/265620.pdf" target="_blank" rel="noopener noreferrer">Income-tax Act 2025, sections 19, 156 and 202</a>,{" "}
            <a style={link} href="https://www.indiabudget.gov.in/doc/memo.pdf" target="_blank" rel="noopener noreferrer">4% cess (Budget memorandum)</a>,{" "}
            <a style={link} href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2313790&lang=2&reg=48" target="_blank" rel="noopener noreferrer">EPF wage ceiling (PIB)</a>,{" "}
            <a style={link} href="https://www.labour.gov.in/static/uploads/2026/11/da640b1558a315e81e22ce5ac12f463f.pdf" target="_blank" rel="noopener noreferrer">Labour Codes FAQs (Ministry of Labour)</a>.
          </p>
        </section>
      </div>
      <FAQ faqs={FAQS} />
      <Footer />
    </main>
  );
}
