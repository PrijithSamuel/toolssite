"use client";
import { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import FAQ from "../../components/FAQ";
import LastUpdated from "../../components/LastUpdated";

function fmt(n) { return Math.round(n).toLocaleString("en-GB"); }
function fmtDec(n, d = 2) { return n.toLocaleString("en-GB", { minimumFractionDigits: d, maximumFractionDigits: d }); }

function calcMonthly(principal, annualRate, years) {
  if (annualRate === 0) return principal / (years * 12);
  const r = annualRate / 100 / 12;
  const n = years * 12;
  return principal * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}

// 2027 figures. Update every January.
const NHG_LIMIT = 500000;
const HYPOTHEEKRENTEAFTREK_RATE = 0.3802; // maximum
const INVESTOR_TRANSFER_TAX = 0.07;

const card = { background: "white", border: "0.5px solid #E0E7FF", borderRadius: "12px", padding: "24px", marginTop: "24px" };
const h2 = { fontSize: "18px", fontWeight: "600", color: "#1E1B4B", marginBottom: "10px" };
const h3 = { fontSize: "15px", fontWeight: "600", color: "#1E1B4B", margin: "18px 0 8px" };
const text = { fontSize: "14px", color: "#4B5563", lineHeight: "1.75", marginBottom: "10px" };
const small = { fontSize: "12px", color: "#6B7280", lineHeight: "1.7", margin: "10px 0 0" };
const link = { color: "#4F46E5", textDecoration: "underline" };
const th = { textAlign: "left", padding: "8px 10px", fontSize: "12px", color: "#6B7280", borderBottom: "1px solid #E0E7FF" };
const td = { padding: "8px 10px", fontSize: "13px", color: "#374151", borderBottom: "0.5px solid #F3F4F6" };

// 2027 income table (Staatscourant 2026, 38415), interest 3.501–4.000%, below state pension age. Update every January.
const BORROW_ROWS = [
  { income: "€40,000", pct: "23.1%", monthly: "€770", max: "€161,000" },
  { income: "€60,000", pct: "23.1%", monthly: "€1,155", max: "€241,900" },
  { income: "€80,000", pct: "25.8%", monthly: "€1,720", max: "€360,200" },
  { income: "€100,000", pct: "26.6%", monthly: "€2,217", max: "€464,300" },
];

const FAQS = [
  { q: "Can I borrow the full price of a house in the Netherlands?", a: "You can borrow up to 100% of the home's value, as set by a valuer, if your income allows it. You cannot borrow more than the home is worth, so buying costs such as transfer tax, the notary and the valuation usually come from your own savings. A higher loan may be possible if you pay for energy-saving measures." },
  { q: "Does my partner's income count?", a: "Yes. A second income can be counted in full. Two people earning €30,000 each are treated like one person earning €60,000 when the lender looks up the income percentage." },
  { q: "What if I am buying alone?", a: "In 2027 a lender may allow a single buyer with an income above €31,000 to borrow up to €18,000 more than the standard income table gives. The home's value is still the upper limit." },
  { q: "Do student loans and other debts lower my mortgage?", a: "Yes. Lenders take student loans, personal loans and lease contracts into account, and you must report them when you apply. The amounts on this page assume you have no other debts." },
  { q: "Why does the fixed-rate period matter?", a: "If you fix your rate for less than 10 years, the lender generally has to test your income against a higher rate. For the first quarter of 2027 that test rate is 5%, so you can usually borrow less than with a rate fixed for 10 years or longer." },
  { q: "What is the NHG limit in 2027?", a: "The National Mortgage Guarantee (NHG) covers homes up to €500,000 in 2027, or up to €530,000 if you include energy-saving measures. You pay a one-off fee of 0.4% of the mortgage." },
  { q: "How much transfer tax will I pay?", a: "You pay 2% of the price if you will live in the home yourself, and 7% in 2027 if you will not. Buyers aged 18 to 34 can use a one-time exemption for a home of up to €615,000 in 2027." },
];

export default function NetherlandsMortgage() {
  const [price, setPrice] = useState("350000");
  const [deposit, setDeposit] = useState("35000");
  const [rate, setRate] = useState("4.0");
  const [term, setTerm] = useState("30");
  const [buyerType, setBuyerType] = useState("owner");

  const priceVal = parseFloat(price) || 0;
  const depositVal = parseFloat(deposit) || 0;
  const rateVal = parseFloat(rate) || 0;
  const termVal = parseInt(term) || 30;

  const mortgageAmount = Math.max(0, priceVal - depositVal);
  const depositPct = priceVal > 0 ? (depositVal / priceVal) * 100 : 0;
  const ltvPct = priceVal > 0 ? (mortgageAmount / priceVal) * 100 : 0;

  const overdrachtsbelasting = priceVal * (buyerType === "owner" ? 0.02 : INVESTOR_TRANSFER_TAX);
  const nhgEligible = priceVal <= NHG_LIMIT && buyerType === "owner";

  const monthlyPayment = mortgageAmount > 0 ? calcMonthly(mortgageAmount, rateVal, termVal) : 0;
  const totalRepaid = monthlyPayment * termVal * 12;
  const totalInterest = totalRepaid - mortgageAmount;

  const monthlyInterest = mortgageAmount * (rateVal / 100) / 12;
  const monthlyTaxRelief = buyerType === "owner" ? monthlyInterest * HYPOTHEEKRENTEAFTREK_RATE : 0;
  const monthlyAfterRelief = monthlyPayment - monthlyTaxRelief;

  const totalCost = priceVal + overdrachtsbelasting;

  return (
    <main className="min-h-screen" style={{ background: "#F5F3FF" }}>
      <Header breadcrumbs={[{ label: "Finance", href: "/finance" }, { label: "Mortgage Calculator" }]} />
      <div style={{ maxWidth: "740px", margin: "0 auto", padding: "32px 24px" }}>
        <div style={{ marginBottom: "20px" }}>
          <h1 style={{ fontSize: "26px", fontWeight: "600", color: "#1E1B4B", marginBottom: "4px" }}>Netherlands Mortgage Calculator 2027</h1>
          <p style={{ fontSize: "14px", color: "#6B7280" }}>Work out your monthly payment, mortgage interest tax relief and transfer tax.</p>
        </div>
        <LastUpdated date="December 2026 (2027 rates)" source="Rijksoverheid" sourceUrl="https://www.rijksoverheid.nl/themas/overheid-en-democratie/veranderingen-per-1-januari/veranderingen-vanaf-1-januari" />

        <div style={{ background: "white", border: "0.5px solid #E0E7FF", borderRadius: "12px", padding: "24px", marginBottom: "16px" }}>
          <div style={{ marginBottom: "14px" }}>
            <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "6px" }}>Type of buyer</label>
            <div style={{ display: "flex", gap: "8px" }}>
              {[
                { val: "owner", label: "I will live there (2% transfer tax)" },
                { val: "investor", label: "Investor or rental home (7% transfer tax)" },
              ].map(({ val, label }) => (
                <button key={val} onClick={() => setBuyerType(val)} style={{ flex: 1, padding: "9px 10px", borderRadius: "8px", border: "0.5px solid #C7D2FE", background: buyerType === val ? "#4F46E5" : "white", color: buyerType === val ? "white" : "#374151", fontSize: "12px", cursor: "pointer", fontWeight: "500" }}>
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "14px" }}>
            <div>
              <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "5px" }}>Purchase price (€)</label>
              <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} style={{ width: "100%", border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "10px 12px", outline: "none", background: "white", fontSize: "15px", boxSizing: "border-box" }} />
            </div>
            <div>
              <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "5px" }}>
                Your own money (€) {priceVal > 0 && <span style={{ color: "#6366F1", fontWeight: "400" }}>— {fmtDec(depositPct, 1)}%</span>}
              </label>
              <input type="number" value={deposit} onChange={(e) => setDeposit(e.target.value)} style={{ width: "100%", border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "10px 12px", outline: "none", background: "white", fontSize: "15px", boxSizing: "border-box" }} />
              {priceVal > 0 && <div style={{ fontSize: "11px", color: "#9CA3AF", marginTop: "3px" }}>Mortgage amount: €{fmt(mortgageAmount)}</div>}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            <div>
              <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "5px" }}>Interest rate (%)</label>
              <input type="number" step="0.1" value={rate} onChange={(e) => setRate(e.target.value)} style={{ width: "100%", border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "10px 12px", outline: "none", background: "white", fontSize: "15px", boxSizing: "border-box" }} />
            </div>
            <div>
              <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "5px" }}>Term (years)</label>
              <select value={term} onChange={(e) => setTerm(e.target.value)} style={{ width: "100%", border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "10px 12px", outline: "none", background: "white", fontSize: "14px", cursor: "pointer" }}>
                {[10, 15, 20, 25, 30].map((y) => <option key={y} value={y}>{y} years</option>)}
              </select>
            </div>
          </div>
        </div>

        {mortgageAmount > 0 && (
          <>
            {/* NHG badge */}
            {nhgEligible && (
              <div style={{ background: "#ECFDF5", border: "0.5px solid #6EE7B7", borderRadius: "10px", padding: "12px 16px", marginBottom: "16px", display: "flex", gap: "10px", alignItems: "center" }}>
                <span style={{ fontSize: "20px" }}>🛡️</span>
                <div>
                  <div style={{ fontSize: "13px", fontWeight: "700", color: "#065F46" }}>NHG eligible — Nationale Hypotheek Garantie</div>
                  <div style={{ fontSize: "12px", color: "#065F46" }}>Home price ≤ €{fmt(NHG_LIMIT)} — you may qualify for NHG guarantee and a lower interest rate.</div>
                </div>
              </div>
            )}

            <div style={{ background: "#EEF2FF", border: "0.5px solid #C7D2FE", borderRadius: "12px", padding: "24px", marginBottom: "16px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "16px" }}>
                <div>
                  <div style={{ fontSize: "11px", color: "#6366F1", fontWeight: "600", marginBottom: "4px", textTransform: "uppercase" }}>Gross monthly payment</div>
                  <div style={{ fontSize: "40px", fontWeight: "700", color: "#374151" }}>€{fmt(monthlyPayment)}</div>
                  <div style={{ fontSize: "12px", color: "#9CA3AF" }}>before tax deduction</div>
                </div>
                <div>
                  <div style={{ fontSize: "11px", color: "#4F46E5", fontWeight: "600", marginBottom: "4px", textTransform: "uppercase" }}>Net monthly payment (after tax relief)</div>
                  <div style={{ fontSize: "40px", fontWeight: "700", color: "#4F46E5" }}>€{fmt(monthlyAfterRelief)}</div>
                  <div style={{ fontSize: "12px", color: "#9CA3AF" }}>{buyerType === "owner" ? "first month, max. relief 38.02%" : "no interest relief for rental property"}</div>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" }}>
                {[
                  { label: "Loan to value (LTV)", val: `${fmtDec(ltvPct, 1)}%` },
                  { label: "Monthly tax relief", val: `€${fmt(monthlyTaxRelief)}` },
                  { label: "Transfer tax", val: `€${fmt(overdrachtsbelasting)}` },
                ].map((i) => (
                  <div key={i.label} style={{ background: "white", borderRadius: "8px", padding: "12px", textAlign: "center" }}>
                    <div style={{ fontSize: "11px", color: "#9CA3AF" }}>{i.label}</div>
                    <div style={{ fontSize: "17px", fontWeight: "700", color: "#374151" }}>{i.val}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ background: "white", border: "0.5px solid #E0E7FF", borderRadius: "12px", overflow: "hidden", marginBottom: "16px" }}>
              {[
                { label: "Mortgage amount", val: `€${fmt(mortgageAmount)}` },
                { label: `Total repaid (${termVal} years)`, val: `€${fmt(totalRepaid)}` },
                { label: "Total interest paid", val: `€${fmt(totalInterest)}`, color: "#EF4444" },
                { label: `Transfer tax (${buyerType === "owner" ? "2%" : "7%"})`, val: `€${fmt(overdrachtsbelasting)}`, color: "#F97316" },
                { label: "Price plus transfer tax", val: `€${fmt(totalCost)}`, bold: true, color: "#4F46E5" },
              ].map((r) => (
                <div key={r.label} style={{ padding: "11px 20px", borderBottom: "0.5px solid #F3F4F6", display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                  <span style={{ color: "#374151" }}>{r.label}</span>
                  <span style={{ fontWeight: r.bold ? "700" : "500", color: r.color || "#1E1B4B" }}>{r.val}</span>
                </div>
              ))}
            </div>

            <div style={{ background: "#EEF2FF", border: "0.5px solid #C7D2FE", borderRadius: "10px", padding: "12px 16px", fontSize: "11px", color: "#6B7280" }}>
              ⚠️ Estimate only. Tax relief on mortgage interest (hypotheekrenteaftrek) is at most 38.02% in 2027. It is lower on a smaller income, and it falls as you pay less interest. The tax on the home&apos;s notional rental value (eigenwoningforfait) is not included. Buyers aged 18 to 34 can use a one-time exemption from transfer tax (overdrachtsbelasting) for a home of up to €615,000. Ask an independent mortgage adviser for personal advice.
            </div>
          </>
        )}

        <section style={card}>
          <h2 style={h2}>How much can I borrow?</h2>
          <p style={text}>This Dutch mortgage calculator shows what a loan costs each month. How much a lender will give you is a separate question, and two limits apply. The lower one counts:</p>
          <ul style={{ ...text, paddingLeft: "20px", listStyle: "disc" }}>
            <li><strong>Your income.</strong> Each year the government sets the share of your gross income that may go to mortgage payments. It depends on your income and the interest rate.</li>
            <li><strong>The home&apos;s value.</strong> You can borrow up to 100% of it.</li>
          </ul>
          <p style={text}>The table shows the most you could borrow on income alone in 2027. It assumes a 4% interest rate, a 30-year loan with equal monthly payments, a rate fixed for at least 10 years, no other debts, and that you are below state pension age.</p>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead><tr><th style={th}>Gross yearly income</th><th style={th}>Share for housing</th><th style={th}>Highest monthly payment</th><th style={th}>Mortgage, about</th></tr></thead>
              <tbody>
                {BORROW_ROWS.map((r) => (
                  <tr key={r.income}><td style={td}>{r.income}</td><td style={td}>{r.pct}</td><td style={td}>{r.monthly}</td><td style={{ ...td, fontWeight: "600" }}>{r.max}</td></tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 style={h3}>Worked example: €60,000 income</h3>
          <ol style={{ ...text, paddingLeft: "20px", listStyle: "decimal" }}>
            <li>At 4% interest, 23.1% of a €60,000 income may go to the mortgage. That is €13,860 a year, or €1,155 a month.</li>
            <li>Over 30 years at 4%, €1,155 a month pays for a mortgage of about €241,900.</li>
            <li>Say you find a home for €260,000 and put in €20,000. You need a €240,000 mortgage, which is within the limit.</li>
            <li>The gross payment is €1,146 a month. In the first month, tax relief on the interest is at most €304, which leaves about €842.</li>
            <li>Transfer tax at 2% adds €5,200, which you pay from your savings along with the other buying costs.</li>
          </ol>
          <p style={text}>To check this in the calculator, enter 260000 as the purchase price, 20000 as your own money, 4 as the interest rate and 30 years as the term.</p>
          <p style={small}>
            This is an estimate, not an offer. Lenders make their own assessment and may lend less. Sources:{" "}
            <a style={link} href="https://zoek.officielebekendmakingen.nl/stcrt-2026-38415.html" target="_blank" rel="noopener noreferrer">2027 income table (Staatscourant)</a>,{" "}
            <a style={link} href="https://www.rijksoverheid.nl/onderwerpen/huis-kopen/vraag-en-antwoord/maximaal-bedrag-lenen-koopwoning" target="_blank" rel="noopener noreferrer">borrowing limits (Rijksoverheid)</a>,{" "}
            <a style={link} href="https://www.afm.nl/nl-nl/sector/kredietaanbieders/hypothecair-krediet" target="_blank" rel="noopener noreferrer">test rate (AFM)</a>.
          </p>
        </section>
      </div>
      <FAQ faqs={FAQS} />
      <Footer />
    </main>
  );
}
