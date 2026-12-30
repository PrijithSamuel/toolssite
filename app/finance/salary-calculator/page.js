"use client";
import { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import LastUpdated from "../../components/LastUpdated";

// 2027 federal figures for a single filer (IRS, SSA). Update every January.
const STANDARD_DEDUCTION = 16600;
const SOCIAL_SECURITY_WAGE_BASE = 192300;
const BRACKETS = [
  { rate: 0.10, min: 0, max: 12800 },
  { rate: 0.12, min: 12800, max: 52025 },
  { rate: 0.22, min: 52025, max: 109125 },
  { rate: 0.24, min: 109125, max: 208325 },
  { rate: 0.32, min: 208325, max: 264550 },
  { rate: 0.35, min: 264550, max: 661375 },
  { rate: 0.37, min: 661375, max: Infinity },
];

function bracketTaxes(taxable) {
  return BRACKETS.filter((b) => taxable > b.min).map((b) => ({ ...b, tax: (Math.min(taxable, b.max) - b.min) * b.rate }));
}

// 6.2% Social Security up to the wage base, 1.45% Medicare, plus 0.9% above $200,000
function calcFica(income) {
  return Math.min(income, SOCIAL_SECURITY_WAGE_BASE) * 0.062 + income * 0.0145 + Math.max(0, income - 200000) * 0.009;
}

function fmt(n, dec = 2) {
  return n.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
}

function Row({ label, value, sub, accent }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "0.5px solid #F3F4F6" }}>
      <div>
        <div style={{ fontSize: "13px", fontWeight: "500", color: "#374151" }}>{label}</div>
        {sub && <div style={{ fontSize: "11px", color: "#9CA3AF" }}>{sub}</div>}
      </div>
      <div style={{ fontSize: "18px", fontWeight: "500", color: accent || "#4F46E5" }}>${fmt(value)}</div>
    </div>
  );
}

export default function SalaryCalculator() {
  const [salary, setSalary] = useState("75000");

  const annual = parseFloat(salary) || 0;
  const monthly = annual / 12;
  const biweekly = annual / 26;
  const weekly = annual / 52;
  const daily = annual / 260;
  const hourly = annual / 2080;

  const taxableIncome = Math.max(0, annual - STANDARD_DEDUCTION);
  const appliedBrackets = bracketTaxes(taxableIncome);
  const incomeTax = appliedBrackets.reduce((sum, b) => sum + b.tax, 0);
  const fica = calcFica(annual);
  const tax = incomeTax + fica;
  const netAnnual = annual - tax;
  const effectiveRate = annual > 0 ? (tax / annual) * 100 : 0;

  return (
    <main className="min-h-screen" style={{ background: "#F5F3FF" }}>
      <Header breadcrumbs={[{ label: "Finance", href: "/finance" }, { label: "Salary Calculator" }]} />
      <div style={{ maxWidth: "640px", margin: "0 auto", padding: "32px 24px" }}>
        <div style={{ marginBottom: "24px" }}>
          <h1 style={{ fontSize: "28px", fontWeight: "500", color: "#1E1B4B", marginBottom: "6px" }}>Salary Calculator</h1>
          <p style={{ fontSize: "14px", color: "#6B7280" }}>Break down annual salary into monthly, weekly, and hourly rates with estimated US taxes.</p>
        </div>
        <LastUpdated date="December 2026 (2027 rates)" source="IRS" sourceUrl="https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2027-taxpayers-continue-to-benefit-from-the-working-families-tax-cuts" />

        <div style={{ background: "white", border: "0.5px solid #E0E7FF", borderRadius: "12px", padding: "24px", marginBottom: "16px" }}>
          <label style={{ fontSize: "13px", fontWeight: "500", color: "#374151", display: "block", marginBottom: "6px" }}>Annual Salary ($)</label>
          <input
            type="number"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            placeholder="75,000"
            style={{ width: "100%", border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "12px 14px", outline: "none", background: "white", fontSize: "18px", boxSizing: "border-box" }}
          />
        </div>

        {annual > 0 && (
          <>
            <div style={{ background: "white", border: "0.5px solid #E0E7FF", borderRadius: "12px", padding: "20px 24px", marginBottom: "16px" }}>
              <div style={{ fontSize: "13px", fontWeight: "500", color: "#6B7280", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "0.5px", fontSize: "11px" }}>Gross Pay Breakdown</div>
              <Row label="Annual" value={annual} />
              <Row label="Monthly" sub="÷ 12 months" value={monthly} />
              <Row label="Bi-weekly" sub="÷ 26 pay periods" value={biweekly} />
              <Row label="Weekly" sub="÷ 52 weeks" value={weekly} />
              <Row label="Daily" sub="÷ 260 working days" value={daily} />
              <Row label="Hourly" sub="÷ 2,080 hours/year (40 hrs/wk)" value={hourly} />
            </div>

            <div style={{ background: "#EEF2FF", border: "0.5px solid #C7D2FE", borderRadius: "12px", padding: "20px 24px", marginBottom: "16px" }}>
              <div style={{ fontSize: "11px", fontWeight: "500", color: "#6366F1", marginBottom: "12px", textTransform: "uppercase", letterSpacing: "0.5px" }}>Estimated US Federal Tax and FICA (2027, Single Filer)</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "16px" }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "11px", color: "#6B7280", marginBottom: "4px" }}>Est. Tax</div>
                  <div style={{ fontSize: "24px", fontWeight: "500", color: "#EF4444" }}>${fmt(tax)}</div>
                </div>
                <div style={{ textAlign: "center", borderLeft: "1px solid #C7D2FE", borderRight: "1px solid #C7D2FE" }}>
                  <div style={{ fontSize: "11px", color: "#6B7280", marginBottom: "4px" }}>Net Annual</div>
                  <div style={{ fontSize: "24px", fontWeight: "500", color: "#10B981" }}>${fmt(netAnnual)}</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "11px", color: "#6B7280", marginBottom: "4px" }}>Effective Rate</div>
                  <div style={{ fontSize: "24px", fontWeight: "500", color: "#4F46E5" }}>{effectiveRate.toFixed(1)}%</div>
                </div>
              </div>

              <div style={{ fontSize: "12px", fontWeight: "500", color: "#374151", marginBottom: "8px" }}>Tax Brackets Applied</div>
              <div style={{ fontSize: "12px", color: "#6B7280", padding: "4px 0" }}>Taxable income after the ${fmt(STANDARD_DEDUCTION, 0)} standard deduction: ${fmt(taxableIncome)}</div>
              {appliedBrackets.map((b) => {
                return (
                  <div key={b.rate} style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#6B7280", padding: "4px 0", borderBottom: "0.5px solid #E0E7FF" }}>
                    <span style={{ color: "#374151" }}>{(b.rate * 100).toFixed(0)}% bracket (${fmt(b.min, 0)} – {b.max === Infinity ? "+" : "$" + fmt(b.max, 0)})</span>
                    <span style={{ color: "#EF4444", fontWeight: "500" }}>−${fmt(b.tax)}</span>
                  </div>
                );
              })}
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#6B7280", padding: "4px 0", borderBottom: "0.5px solid #E0E7FF" }}>
                <span style={{ color: "#374151" }}>FICA (Social Security and Medicare)</span>
                <span style={{ color: "#EF4444", fontWeight: "500" }}>−${fmt(fica)}</span>
              </div>
              <div style={{ fontSize: "11px", color: "#9CA3AF", marginTop: "8px" }}>
                * Estimate only. Uses the standard deduction. Does not include state or local tax, retirement contributions, credits or other deductions.
              </div>
            </div>
          </>
        )}
      </div>
      <Footer />
    </main>
  );
}
