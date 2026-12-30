"use client";
import { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { BOX1_LABEL, EXPAT_GROUPS, calcDutchNet, expatAllowance } from "../../lib/netherlandsTax";
import LastUpdated from "../../components/LastUpdated";

function fmt(n) { return Math.round(n).toLocaleString("nl-NL"); }
function fmtDec(n, d = 2) { return n.toLocaleString("nl-NL", { minimumFractionDigits: d, maximumFractionDigits: d }); }

function calcAll(gross, use30) {
  const { taxable: taxableGross, grossTax, ahk, ak, tax: netTax, net: netAnnual } = calcDutchNet(gross, use30 ? expatAllowance(gross) : 0);
  const totalCredits = ahk + ak;
  const effectiveRate = gross > 0 ? (netTax / gross) * 100 : 0;
  return { taxableGross, grossTax, ahk, ak, totalCredits, netTax, netAnnual, netMonthly: netAnnual / 12, effectiveRate };
}

export default function NetherlandsTax() {
  const [salaryInput, setSalaryInput] = useState("60000");
  const [use30, setUse30] = useState(false);

  const salary = parseFloat(salaryInput) || 0;
  const res = salary > 0 ? calcAll(salary, use30) : null;
  const resWithout = salary > 0 && use30 ? calcAll(salary, false) : null;

  return (
    <main className="min-h-screen" style={{ background: "#F5F3FF" }}>
      <Header breadcrumbs={[{ label: "Finance", href: "/finance" }, { label: "Dutch Income Tax" }]} />
      <div style={{ maxWidth: "720px", margin: "0 auto", padding: "32px 24px" }}>
        <div style={{ marginBottom: "20px" }}>
          <h1 style={{ fontSize: "26px", fontWeight: "600", color: "#1E1B4B", marginBottom: "4px" }}>Dutch Income Tax Calculator 2027</h1>
          <p style={{ fontSize: "14px", color: "#6B7280" }}>Bruto netto berekenen — Box 1 tax, heffingskortingen and expat scheme (30% ruling) for the Netherlands.</p>
        </div>

        <LastUpdated date="December 2026 (2027 rates)" source="Belastingdienst" sourceUrl="https://www.belastingdienst.nl/wps/wcm/connect/nl/voorlopige-aanslag/content/voorlopige-aanslag-tarieven-en-heffingskortingen" />

        <div style={{ background: "white", border: "0.5px solid #E0E7FF", borderRadius: "12px", padding: "24px", marginBottom: "16px" }}>
          <div style={{ marginBottom: "18px" }}>
            <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "6px" }}>Bruto jaarsalaris (Gross Annual Salary)</label>
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", fontSize: "20px", color: "#6B7280" }}>€</span>
              <input
                type="number"
                value={salaryInput}
                onChange={(e) => setSalaryInput(e.target.value)}
                placeholder="60000"
                style={{ width: "100%", border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "13px 14px 13px 38px", outline: "none", background: "white", fontSize: "24px", fontWeight: "600", boxSizing: "border-box" }}
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "6px" }}>Expat scheme (30% ruling, 27% from 2027)?</label>
            <div style={{ display: "flex", gap: "8px" }}>
              <button onClick={() => setUse30(false)} style={{ flex: 1, padding: "10px", borderRadius: "8px", border: "0.5px solid #C7D2FE", background: !use30 ? "#4F46E5" : "white", color: !use30 ? "white" : "#374151", fontSize: "13px", cursor: "pointer", fontWeight: "500" }}>No — Standard rates</button>
              <button onClick={() => setUse30(true)} style={{ flex: 1, padding: "10px", borderRadius: "8px", border: "0.5px solid #C7D2FE", background: use30 ? "#4F46E5" : "white", color: use30 ? "white" : "#374151", fontSize: "13px", cursor: "pointer", fontWeight: "500" }}>Yes — up to 27% tax-free</button>
            </div>
            {use30 && salary > 0 && salary <= EXPAT_GROUPS.new.norm && (
              <div style={{ marginTop: "8px", background: "#FEF2F2", border: "0.5px solid #FCA5A5", borderRadius: "8px", padding: "9px 14px", fontSize: "12px", color: "#B91C1C" }}>
                ⚠️ Your taxed salary must stay above €{fmt(EXPAT_GROUPS.new.norm)} in 2027, so no tax-free part is possible at this salary. Lower limits apply to some people: see the expat scheme calculator.
              </div>
            )}
          </div>
        </div>

        {res && (
          <>
            <div style={{ background: "#EEF2FF", border: "0.5px solid #C7D2FE", borderRadius: "12px", padding: "24px", marginBottom: "16px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px", marginBottom: "16px" }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "11px", color: "#6366F1", fontWeight: "600", marginBottom: "4px", textTransform: "uppercase" }}>Netto / Maand</div>
                  <div style={{ fontSize: "34px", fontWeight: "700", color: "#4F46E5" }}>€{fmt(res.netMonthly)}</div>
                </div>
                <div style={{ textAlign: "center", borderLeft: "1px solid #C7D2FE", borderRight: "1px solid #C7D2FE" }}>
                  <div style={{ fontSize: "11px", color: "#6366F1", fontWeight: "600", marginBottom: "4px", textTransform: "uppercase" }}>Netto / Jaar</div>
                  <div style={{ fontSize: "24px", fontWeight: "600", color: "#4F46E5" }}>€{fmt(res.netAnnual)}</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "11px", color: "#6366F1", fontWeight: "600", marginBottom: "4px", textTransform: "uppercase" }}>Effectief tarief</div>
                  <div style={{ fontSize: "34px", fontWeight: "700", color: "#EF4444" }}>{fmtDec(res.effectiveRate, 1)}%</div>
                </div>
              </div>
              <div style={{ height: "10px", background: "#E0E7FF", borderRadius: "5px", overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${100 - res.effectiveRate}%`, background: "linear-gradient(90deg, #4F46E5, #818CF8)", borderRadius: "5px", transition: "width 0.4s" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#6B7280", marginTop: "4px" }}>
                <span>Netto: €{fmt(res.netAnnual)}</span>
                <span>Belasting: €{fmt(res.netTax)} ({fmtDec(res.effectiveRate, 1)}%)</span>
              </div>
            </div>

            <div style={{ background: "white", border: "0.5px solid #E0E7FF", borderRadius: "12px", overflow: "hidden", marginBottom: "16px" }}>
              <div style={{ padding: "10px 20px", borderBottom: "0.5px solid #E0E7FF", display: "grid", gridTemplateColumns: "1fr 130px", fontSize: "11px", fontWeight: "600", color: "#6B7280", background: "#F8F9FF" }}>
                <span>Omschrijving</span><span style={{ textAlign: "right" }}>Bedrag / jaar</span>
              </div>
              {[
                { label: "Bruto salaris", val: salary, color: "#1E1B4B", bold: true },
                { label: use30 ? "Belastbaar loon (expatregeling)" : "Belastbaar loon (Box 1)", val: res.taxableGross, color: "#374151" },
                { label: `Box 1 belasting (${BOX1_LABEL})`, val: -res.grossTax, color: "#EF4444" },
                { label: "Algemene heffingskorting", val: res.ahk, color: "#10B981" },
                { label: "Arbeidskorting", val: res.ak, color: "#10B981" },
                { label: "Netto te betalen belasting", val: -res.netTax, color: "#EF4444", bold: true },
                { label: "Netto salaris (jaar)", val: res.netAnnual, color: "#4F46E5", bold: true },
              ].map((r) => (
                <div key={r.label} style={{ padding: "10px 20px", borderBottom: "0.5px solid #F3F4F6", display: "grid", gridTemplateColumns: "1fr 130px", fontSize: "13px" }}>
                  <span style={{ color: "#374151" }}>{r.label}</span>
                  <span style={{ textAlign: "right", fontWeight: r.bold ? "700" : "500", color: r.color }}>
                    {r.val < 0 ? `−€${fmt(Math.abs(r.val))}` : `€${fmt(r.val)}`}
                  </span>
                </div>
              ))}
            </div>

            {use30 && resWithout && (
              <div style={{ background: "white", border: "0.5px solid #E0E7FF", borderRadius: "12px", padding: "18px 20px", marginBottom: "16px" }}>
                <div style={{ fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "12px" }}>Expatregeling voordeel (annual saving)</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px" }}>
                  {[
                    { label: "Without expat scheme", val: `€${fmt(resWithout.netAnnual)}/yr`, sub: `€${fmt(resWithout.netMonthly)}/mo` },
                    { label: "With expat scheme", val: `€${fmt(res.netAnnual)}/yr`, sub: `€${fmt(res.netMonthly)}/mo` },
                    { label: "Annual saving", val: `€${fmt(res.netAnnual - resWithout.netAnnual)}`, sub: `€${fmt((res.netAnnual - resWithout.netAnnual) / 12)}/mo`, highlight: true },
                  ].map((i) => (
                    <div key={i.label} style={{ background: i.highlight ? "#EEF2FF" : "#F8F9FF", borderRadius: "8px", padding: "12px", textAlign: "center" }}>
                      <div style={{ fontSize: "11px", color: "#9CA3AF" }}>{i.label}</div>
                      <div style={{ fontSize: "16px", fontWeight: "700", color: i.highlight ? "#4F46E5" : "#374151" }}>{i.val}</div>
                      <div style={{ fontSize: "11px", color: "#6B7280" }}>{i.sub}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div style={{ background: "#EEF2FF", border: "0.5px solid #C7D2FE", borderRadius: "10px", padding: "12px 16px", fontSize: "11px", color: "#6B7280" }}>
              ⚠️ Approximation using 2027 Belastingdienst rates for people below state pension age. The expat scheme result is for people who started in 2025 or later. Does not include pension contributions, or other personal deductions. Consult a belastingadviseur or mijnbelastingdienst.nl for exact figures.
            </div>
          </>
        )}
      </div>
      <Footer />
    </main>
  );
}
