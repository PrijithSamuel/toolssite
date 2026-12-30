"use client";
import { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import FAQ from "../../components/FAQ";
import LastUpdated from "../../components/LastUpdated";
import { PROVINCES, calcCanadaTax } from "../../lib/canadaTax";

function fmt(n) { return Math.abs(Math.round(n)).toLocaleString("en-CA"); }
function fmtDec(n, d = 1) { return n.toLocaleString("en-CA", { minimumFractionDigits: d, maximumFractionDigits: d }); }

const CANADA_TAX_FAQS = [
  {
    q: "What is the federal Basic Personal Amount (BPA) for 2027?",
    a: "The federal Basic Personal Amount for 2027 is $16,879. It gives a non-refundable credit of 14% of that amount (about $2,363). It is gradually reduced for incomes above $186,157, down to a minimum of $15,214 at $265,203.",
  },
  {
    q: "What are the Canadian federal income tax brackets for 2027?",
    a: "Canada's 2027 federal tax brackets are: 14% on the first $60,044; 20.5% on $60,044–$120,088; 26% on $120,088–$186,157; 29% on $186,157–$265,203; and 33% on income above $265,203.",
  },
  {
    q: "Do I pay provincial income tax on top of federal tax?",
    a: "Yes. Canada uses a two-tier system — you pay both federal income tax and provincial or territorial tax. Each province sets its own rate schedules. Quebec residents also file a separate provincial return with Revenu Québec.",
  },
  {
    q: "What are CPP and EI deductions and how much are they?",
    a: "In 2027, CPP (Canada Pension Plan) is 5.75% on earnings between $3,500 and $76,700, up to $4,209, plus 4% on earnings between $76,700 and $87,400, up to $428. EI (Employment Insurance) is 1.64% of insurable earnings, up to $1,161.12. Quebec has its own rates. EI and the base part of CPP generate tax credits, and the rest of CPP is deducted from taxable income.",
  },
  {
    q: "Which Canadian province has the lowest income tax rate?",
    a: "In 2027, Nunavut (4%), Ontario (5.05%) and British Columbia (5.6%) have the lowest starting rates. Among the provinces, Alberta starts at 8%, has the largest basic personal amount ($23,225) and has no provincial sales tax. The highest top rate on paper is Quebec at 25.75%, although Quebec residents also pay 16.5% less federal tax.",
  },
];

export default function CanadaIncomeTax() {
  const [incomeInput, setIncomeInput] = useState("80000");
  const [provinceCode, setProvinceCode] = useState("ON");

  const income = parseFloat(incomeInput) || 0;
  const { province, fedTax, provTax, cpp, ei, qpip, total: totalTax, net: netAnnual, marginalRate: marginal } = calcCanadaTax(income, provinceCode);
  const isQC = provinceCode === "QC";
  const effectiveRate = income > 0 ? (totalTax / income) * 100 : 0;
  const marginalRate = marginal * 100;

  return (
    <main className="min-h-screen" style={{ background: "#F5F3FF" }}>
      <Header breadcrumbs={[{ label: "Finance", href: "/finance" }, { label: "Canadian Income Tax" }]} />
      <div style={{ maxWidth: "740px", margin: "0 auto", padding: "32px 24px" }}>
        <div style={{ marginBottom: "20px" }}>
          <h1 style={{ fontSize: "26px", fontWeight: "600", color: "#1E1B4B", marginBottom: "4px" }}>Canadian Income Tax Calculator 2027</h1>
          <p style={{ fontSize: "14px", color: "#6B7280" }}>Federal + provincial tax, CPP and EI — CRA 2027 rates for all provinces and territories.</p>
        </div>
        <LastUpdated date="December 2026 (2027 rates)" source="Canada Revenue Agency" sourceUrl="https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/t4127-payroll-deductions-formulas/t4127-jan/t4127-jan-payroll-deductions-formulas-computer-programs.html" />
        <div style={{ background: "white", border: "0.5px solid #E0E7FF", borderRadius: "12px", padding: "20px", marginBottom: "20px", fontSize: "14px", color: "#4B5563", lineHeight: "1.8" }}>
          Canada uses a combined federal-provincial tax system. Federal tax is worked out on your taxable income, then reduced by credits for the Basic Personal Amount ($16,879 in 2027), CPP contributions and EI premiums. Each province adds its own progressive tax on the same income — so your combined marginal rate in Nova Scotia reaches 54% at the top, while in Alberta it reaches 48%. Most credits are worth 14% federally, plus the lowest rate in your province.
        </div>
        <div style={{ marginBottom: "20px" }}>
        </div>

        <div style={{ background: "white", border: "0.5px solid #E0E7FF", borderRadius: "12px", padding: "24px", marginBottom: "16px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            <div>
              <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "5px" }}>Annual Employment Income ($)</label>
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "#6B7280" }}>$</span>
                <input type="number" value={incomeInput} onChange={(e) => setIncomeInput(e.target.value)} placeholder="80000" style={{ width: "100%", border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "12px 12px 12px 26px", outline: "none", background: "white", fontSize: "20px", fontWeight: "600", boxSizing: "border-box" }} />
              </div>
            </div>
            <div>
              <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "5px" }}>Province / Territory</label>
              <select value={provinceCode} onChange={(e) => setProvinceCode(e.target.value)} style={{ width: "100%", border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "12px 12px", outline: "none", background: "white", fontSize: "14px", cursor: "pointer" }}>
                {PROVINCES.map((p) => <option key={p.code} value={p.code}>{p.name}</option>)}
              </select>
            </div>
          </div>
        </div>

        {income > 0 && (
          <>
            <div style={{ background: "#EEF2FF", border: "0.5px solid #C7D2FE", borderRadius: "12px", padding: "24px", marginBottom: "16px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px", marginBottom: "16px" }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "11px", color: "#6366F1", fontWeight: "600", marginBottom: "4px", textTransform: "uppercase" }}>Take-Home / Month</div>
                  <div style={{ fontSize: "32px", fontWeight: "700", color: "#4F46E5" }}>${fmt(netAnnual / 12)}</div>
                </div>
                <div style={{ textAlign: "center", borderLeft: "1px solid #C7D2FE", borderRight: "1px solid #C7D2FE" }}>
                  <div style={{ fontSize: "11px", color: "#6366F1", fontWeight: "600", marginBottom: "4px", textTransform: "uppercase" }}>Take-Home / Year</div>
                  <div style={{ fontSize: "22px", fontWeight: "600", color: "#4F46E5" }}>${fmt(netAnnual)}</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "11px", color: "#EF4444", fontWeight: "600", marginBottom: "4px", textTransform: "uppercase" }}>Effective Rate</div>
                  <div style={{ fontSize: "32px", fontWeight: "700", color: "#EF4444" }}>{fmtDec(effectiveRate)}%</div>
                </div>
              </div>
              <div style={{ height: "9px", background: "#E0E7FF", borderRadius: "5px", overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${100 - effectiveRate}%`, background: "linear-gradient(90deg,#4F46E5,#818CF8)", borderRadius: "5px", transition: "width 0.4s" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#6B7280", marginTop: "4px" }}>
                <span>Take-home: ${fmt(netAnnual)}</span>
                <span>Total tax: ${fmt(totalTax)} | Marginal: {fmtDec(marginalRate)}%</span>
              </div>
            </div>

            <div style={{ background: "white", border: "0.5px solid #E0E7FF", borderRadius: "12px", overflow: "hidden", marginBottom: "16px" }}>
              <div style={{ padding: "10px 20px", display: "grid", gridTemplateColumns: "1fr 130px 80px", fontSize: "11px", fontWeight: "600", color: "#6B7280", background: "#F8F9FF", borderBottom: "0.5px solid #E0E7FF" }}>
                <span>Deduction</span><span style={{ textAlign: "right" }}>Annual</span><span style={{ textAlign: "right" }}>% of income</span>
              </div>
              {[
                { label: "Gross income", val: income, color: "#1E1B4B", bold: true },
                { label: `Federal income tax (after credits)`, val: fedTax, color: "#EF4444" },
                { label: `${province?.name} provincial tax`, val: provTax, color: "#F97316" },
                { label: `${isQC ? "QPP" : "CPP"} contributions`, val: cpp, color: "#8B5CF6" },
                { label: `EI premiums (${isQC ? "1.29" : "1.64"}%)`, val: ei, color: "#6366F1" },
                ...(isQC ? [{ label: "QPIP premiums (0.43%)", val: qpip, color: "#0D9488" }] : []),
                { label: "Total deductions", val: totalTax, color: "#EF4444", bold: true },
                { label: "✓ Net take-home", val: netAnnual, color: "#4F46E5", bold: true },
              ].map((r) => (
                <div key={r.label} style={{ padding: "10px 20px", borderBottom: "0.5px solid #F3F4F6", display: "grid", gridTemplateColumns: "1fr 130px 80px", fontSize: "13px" }}>
                  <span style={{ color: "#374151" }}>{r.label}</span>
                  <span style={{ textAlign: "right", fontWeight: r.bold ? "700" : "500", color: r.color }}>${fmt(r.val)}</span>
                  <span style={{ textAlign: "right", color: "#9CA3AF", fontSize: "12px" }}>{income > 0 ? fmtDec(r.val / income * 100) : 0}%</span>
                </div>
              ))}
            </div>

            <div style={{ background: "white", border: "0.5px solid #E0E7FF", borderRadius: "12px", padding: "16px 20px", marginBottom: "16px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" }}>
                {[
                  { label: "Marginal Tax Rate", val: `${fmtDec(marginalRate)}%` },
                  { label: "Federal Basic Personal Amount", val: "$16,879" },
                  { label: isQC ? "Max QPP Contribution" : "Max CPP Contribution", val: isQC ? "$5,039.60" : "$4,637" },
                ].map((i) => (
                  <div key={i.label} style={{ background: "#F8F9FF", borderRadius: "8px", padding: "12px", textAlign: "center" }}>
                    <div style={{ fontSize: "11px", color: "#9CA3AF" }}>{i.label}</div>
                    <div style={{ fontSize: "17px", fontWeight: "700", color: "#374151" }}>{i.val}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ background: "#EEF2FF", border: "0.5px solid #C7D2FE", borderRadius: "10px", padding: "12px 16px", fontSize: "11px", color: "#6B7280" }}>
              ⚠️ Estimate for employment income using 2027 federal and provincial payroll rates. Includes the Ontario surtax, health premium and tax reduction, the BC tax reduction and the Quebec abatement. Other provinces&apos; low-income reductions, and other deductions and credits, are not included. Consult a CPA or use CRA My Account for exact figures.
            </div>
          </>
        )}
      </div>
      <FAQ faqs={CANADA_TAX_FAQS} />
      <Footer />
    </main>
  );
}
