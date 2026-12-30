"use client";
import { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import LastUpdated from "../../components/LastUpdated";
import { PERSONAL_RELIEF, calcIncomeTax } from "../../lib/sriLankaTax";

function fmt(n) { return Math.round(n).toLocaleString("en-LK"); }
function fmtDec(n, d = 1) { return n.toLocaleString("en-LK", { minimumFractionDigits: d, maximumFractionDigits: d }); }



export default function SriLankaIncomeTax() {
  const [annualIncome, setAnnualIncome] = useState("3000000");
  const [qualifyingPayments, setQualifyingPayments] = useState("0");

  const income = parseFloat(annualIncome) || 0;
  const qp = parseFloat(qualifyingPayments) || 0;

  const { taxable: taxableIncome, tax, rows } = calcIncomeTax(income, qp);
  const effectiveRate = income > 0 ? (tax / income) * 100 : 0;
  const monthlyAPIT = tax / 12;

  return (
    <main className="min-h-screen" style={{ background: "#F5F3FF" }}>
      <Header breadcrumbs={[{ label: "Finance", href: "/finance" }, { label: "Sri Lanka Income Tax" }]} />
      <div style={{ maxWidth: "720px", margin: "0 auto", padding: "32px 24px" }}>
        <div style={{ marginBottom: "20px" }}>
          <h1 style={{ fontSize: "26px", fontWeight: "600", color: "#1E1B4B", marginBottom: "4px" }}>Personal Income Tax Calculator Sri Lanka 2026/27</h1>
          <p style={{ fontSize: "14px", color: "#6B7280" }}>APIT annual calculation using the 2026/27 tax slabs — salary, business, rent and interest income.</p>
        </div>
        <LastUpdated date="December 2026" source="Inland Revenue Department" sourceUrl="https://www.ird.gov.lk/en/publications/SitePages/tax_chart_2526.aspx?menuid=1404" />

        <div style={{ background: "white", border: "0.5px solid #E0E7FF", borderRadius: "12px", padding: "24px", marginBottom: "16px" }}>
          <div style={{ marginBottom: "16px" }}>
            <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "5px" }}>Total Annual Income (Rs.) — all sources</label>
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", fontSize: "13px", color: "#6B7280", fontWeight: "600" }}>Rs.</span>
              <input type="number" value={annualIncome} onChange={(e) => setAnnualIncome(e.target.value)} placeholder="3000000" style={{ width: "100%", border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "12px 12px 12px 44px", outline: "none", background: "white", fontSize: "20px", fontWeight: "500", boxSizing: "border-box" }} />
            </div>
            {income > 0 && <div style={{ fontSize: "12px", color: "#9CA3AF", marginTop: "4px" }}>= Rs.{fmt(income / 12)} per month</div>}
          </div>

          <div>
            <div>
              <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "5px" }}>Other reliefs and qualifying payments you can claim (Rs.) <span style={{ color: "#9CA3AF", fontWeight: "400" }}>optional</span></label>
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)", fontSize: "12px", color: "#6B7280", fontWeight: "600" }}>Rs.</span>
                <input type="number" value={qualifyingPayments} onChange={(e) => setQualifyingPayments(e.target.value)} style={{ width: "100%", border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "10px 12px 10px 36px", outline: "none", background: "white", fontSize: "14px", boxSizing: "border-box" }} />
              </div>
            </div>
          </div>
        </div>

        {income > 0 && (
          <>
            <div style={{ background: "#EEF2FF", border: "0.5px solid #C7D2FE", borderRadius: "12px", padding: "24px", marginBottom: "16px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 170px), 1fr))", gap: "16px" }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "11px", color: "#6366F1", fontWeight: "600", marginBottom: "4px", textTransform: "uppercase" }}>Annual Tax</div>
                  <div style={{ fontSize: "32px", fontWeight: "700", color: "#EF4444" }}>Rs.{fmt(tax)}</div>
                </div>
                <div style={{ textAlign: "center", borderLeft: "1px solid #C7D2FE", borderRight: "1px solid #C7D2FE" }}>
                  <div style={{ fontSize: "11px", color: "#6366F1", fontWeight: "600", marginBottom: "4px", textTransform: "uppercase" }}>Monthly APIT</div>
                  <div style={{ fontSize: "32px", fontWeight: "700", color: "#4F46E5" }}>Rs.{fmt(monthlyAPIT)}</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "11px", color: "#6366F1", fontWeight: "600", marginBottom: "4px", textTransform: "uppercase" }}>Effective Rate</div>
                  <div style={{ fontSize: "32px", fontWeight: "700", color: "#374151" }}>{fmtDec(effectiveRate)}%</div>
                </div>
              </div>
            </div>

            <div style={{ background: "white", border: "0.5px solid #E0E7FF", borderRadius: "12px", overflow: "hidden", marginBottom: "16px" }}>
              <div style={{ padding: "10px 20px", fontSize: "11px", fontWeight: "600", color: "#6B7280", background: "#F8F9FF", borderBottom: "0.5px solid #E0E7FF" }}>Taxable Income Calculation</div>
              {[
                { label: "Total annual income", val: income, color: "#1E1B4B", bold: true },
                { label: "Less: Personal relief", val: -PERSONAL_RELIEF, color: "#10B981" },
                ...(qp > 0 ? [{ label: "Less: Other reliefs and qualifying payments", val: -qp, color: "#10B981" }] : []),
                { label: "Taxable income", val: taxableIncome, color: "#374151", bold: true },
              ].map((r) => (
                <div key={r.label} style={{ padding: "10px 20px", borderBottom: "0.5px solid #F3F4F6", display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                  <span style={{ color: "#374151" }}>{r.label}</span>
                  <span style={{ fontWeight: r.bold ? "700" : "500", color: r.color }}>
                    {r.val < 0 ? `− Rs.${fmt(Math.abs(r.val))}` : `Rs.${fmt(r.val)}`}
                  </span>
                </div>
              ))}
            </div>

            <div style={{ background: "white", border: "0.5px solid #E0E7FF", borderRadius: "12px", overflow: "hidden", marginBottom: "16px" }}>
              <div style={{ padding: "10px 20px", fontSize: "11px", fontWeight: "600", color: "#6B7280", background: "#F8F9FF", borderBottom: "0.5px solid #E0E7FF", display: "grid", gridTemplateColumns: "1fr 120px 70px 100px" }}>
                <span>Tax Slab</span><span style={{ textAlign: "right" }}>Amount</span><span style={{ textAlign: "right" }}>Rate</span><span style={{ textAlign: "right" }}>Tax</span>
              </div>
              {rows.map((r) => (
                <div key={r.label} style={{ padding: "9px 20px", borderBottom: "0.5px solid #F3F4F6", display: "grid", gridTemplateColumns: "1fr 120px 70px 100px", fontSize: "12px" }}>
                  <span style={{ color: "#374151" }}>{r.label}</span>
                  <span style={{ textAlign: "right", color: "#6B7280" }}>Rs.{fmt(r.amount)}</span>
                  <span style={{ textAlign: "right", color: "#6B7280" }}>{(r.rate * 100).toFixed(0)}%</span>
                  <span style={{ textAlign: "right", color: r.rate === 0 ? "#10B981" : "#EF4444", fontWeight: "500" }}>Rs.{fmt(r.tax)}</span>
                </div>
              ))}
              <div style={{ padding: "10px 20px", display: "grid", gridTemplateColumns: "1fr 120px 70px 100px", fontSize: "13px", background: "#EEF2FF" }}>
                <span style={{ fontWeight: "700", color: "#4F46E5" }}>Total Annual Tax</span>
                <span />
                <span style={{ textAlign: "right", fontWeight: "600", color: "#EF4444" }}>{fmtDec(effectiveRate)}%</span>
                <span style={{ textAlign: "right", fontWeight: "700", color: "#EF4444" }}>Rs.{fmt(tax)}</span>
              </div>
            </div>

            <div style={{ background: "#EEF2FF", border: "0.5px solid #C7D2FE", borderRadius: "10px", padding: "12px 16px", fontSize: "11px", color: "#6B7280" }}>
              ⚠️ Based on the rates in force since 1 April 2025 (Inland Revenue (Amendment) Act No. 2 of 2025), for the tax year to 31 March 2027. The personal relief is Rs.1,800,000 a year. EPF contributions do not reduce taxable income. Enter other reliefs yourself, for example 25% of rental income or solar panel costs (up to Rs.600,000 a year). Not for investment gains, or for foreign-currency service income, which is taxed at no more than 15%. The 2027 budget proposed changes from April 2027 that are not included.
            </div>
          </>
        )}
      </div>
      <Footer />
    </main>
  );
}
