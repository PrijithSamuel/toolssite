"use client";
import { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import LastUpdated from "../../components/LastUpdated";
import { calcGermanNet, kurzarbeitNet } from "../../lib/germanyTax";

function fmt(n) { return Math.round(n).toLocaleString("de-DE"); }

export default function Kurzarbeit() {
  const [grossM, setGrossM] = useState("3500");
  const [reduction, setReduction] = useState("50");
  const [hasChildren, setHasChildren] = useState(false);

  const gross = parseFloat(grossM) || 0;
  const red = Math.min(100, Math.max(0, parseFloat(reduction) || 0)) / 100;

  const netOf = (monthly) => calcGermanNet(monthly * 12, { childless: !hasChildren }).net / 12;
  const normalNet = netOf(gross);
  const reducedGross = gross * (1 - red);
  const reducedNet = netOf(reducedGross);
  // The allowance is based on lump-sum net pay, not on your actual net pay
  const netDiff = Math.max(0, kurzarbeitNet(gross) - kurzarbeitNet(reducedGross));
  const kugRate = hasChildren ? 0.67 : 0.60;
  const kug = netDiff * kugRate;
  const totalIncome = reducedNet + kug;
  const incomeLoss = normalNet - totalIncome;

  const inp = { border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "10px 12px", outline: "none", background: "white", fontSize: "15px", width: "100%", boxSizing: "border-box" };

  return (
    <main className="min-h-screen" style={{ background: "#F5F3FF" }}>
      <Header breadcrumbs={[{ label: "Finance", href: "/finance" }, { label: "Kurzarbeitergeld-Rechner" }]} />
      <div style={{ maxWidth: "620px", margin: "0 auto", padding: "32px 24px" }}>
        <div style={{ marginBottom: "24px" }}>
          <h1 style={{ fontSize: "26px", fontWeight: "600", color: "#1E1B4B", marginBottom: "4px" }}>Kurzarbeitergeld-Rechner</h1>
          <p style={{ fontSize: "14px", color: "#6B7280" }}>Calculate your Kurzarbeitergeld (short-time work allowance) and compare with normal income.</p>
        </div>
        <LastUpdated date="December 2026" source="§ 106 SGB III" sourceUrl="https://www.gesetze-im-internet.de/sgb_3/__106.html" />

        <div style={{ background: "white", border: "0.5px solid #E0E7FF", borderRadius: "12px", padding: "24px", marginBottom: "16px" }}>
          <div style={{ marginBottom: "16px" }}>
            <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "6px" }}>Bruttogehalt (Monthly Gross) €</label>
            <input type="number" value={grossM} onChange={(e) => setGrossM(e.target.value)} placeholder="3500" style={inp} />
          </div>

          <div style={{ marginBottom: "16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
              <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151" }}>Arbeitsausfallzeit (Hour reduction)</label>
              <span style={{ fontSize: "14px", fontWeight: "700", color: "#4F46E5" }}>{reduction}%</span>
            </div>
            <input type="range" min="0" max="100" step="5" value={reduction} onChange={(e) => setReduction(e.target.value)} style={{ width: "100%", accentColor: "#4F46E5" }} />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#9CA3AF" }}>
              <span>0% (no reduction)</span>
              <span>50% (typical)</span>
              <span>100% (zero hours)</span>
            </div>
          </div>

          <div>
            <label style={{ fontSize: "13px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "8px" }}>Children (Kinder)?</label>
            <div style={{ display: "flex", gap: "8px" }}>
              <button onClick={() => setHasChildren(true)} style={{ flex: 1, padding: "10px", borderRadius: "8px", border: "0.5px solid #C7D2FE", background: hasChildren ? "#4F46E5" : "white", color: hasChildren ? "white" : "#374151", fontSize: "13px", cursor: "pointer", fontWeight: "500" }}>Ja — 67% KUG rate</button>
              <button onClick={() => setHasChildren(false)} style={{ flex: 1, padding: "10px", borderRadius: "8px", border: "0.5px solid #C7D2FE", background: !hasChildren ? "#4F46E5" : "white", color: !hasChildren ? "white" : "#374151", fontSize: "13px", cursor: "pointer", fontWeight: "500" }}>Nein — 60% KUG rate</button>
            </div>
          </div>
        </div>

        {gross > 0 && red > 0 && (
          <>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "16px" }}>
              <div style={{ background: "white", border: "0.5px solid #E0E7FF", borderRadius: "12px", padding: "18px" }}>
                <div style={{ fontSize: "12px", color: "#6B7280", fontWeight: "600", marginBottom: "10px", textTransform: "uppercase" }}>Normal (Full Hours)</div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", marginBottom: "6px" }}>
                  <span style={{ color: "#6B7280" }}>Bruttogehalt</span>
                  <span style={{ fontWeight: "500" }}>{fmt(gross)} €</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", paddingTop: "6px", borderTop: "0.5px solid #E0E7FF" }}>
                  <span style={{ fontWeight: "600", color: "#4F46E5" }}>Nettolohn</span>
                  <span style={{ fontWeight: "700", color: "#4F46E5" }}>{fmt(normalNet)} €</span>
                </div>
              </div>
              <div style={{ background: "#EEF2FF", border: "0.5px solid #C7D2FE", borderRadius: "12px", padding: "18px" }}>
                <div style={{ fontSize: "12px", color: "#6366F1", fontWeight: "600", marginBottom: "10px", textTransform: "uppercase" }}>During Kurzarbeit ({reduction}% reduction)</div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", marginBottom: "4px" }}>
                  <span style={{ color: "#6B7280" }}>Netto ({100 - parseFloat(reduction)}% Stunden)</span>
                  <span style={{ fontWeight: "500" }}>{fmt(reducedNet)} €</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", marginBottom: "6px" }}>
                  <span style={{ color: "#6B7280" }}>Kurzarbeitergeld ({(kugRate * 100).toFixed(0)}%)</span>
                  <span style={{ fontWeight: "500", color: "#10B981" }}>+{fmt(kug)} €</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", fontWeight: "700", color: "#4F46E5", paddingTop: "6px", borderTop: "0.5px solid #C7D2FE" }}>
                  <span>Gesamt</span>
                  <span>{fmt(totalIncome)} €</span>
                </div>
              </div>
            </div>

            <div style={{ background: incomeLoss > 0 ? "#FFF5F5" : "#ECFDF5", border: `0.5px solid ${incomeLoss > 0 ? "#FCA5A5" : "#6EE7B7"}`, borderRadius: "12px", padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "13px", color: "#374151" }}>Einkommensverlust (Income loss vs normal)</span>
              <span style={{ fontSize: "20px", fontWeight: "700", color: incomeLoss > 0 ? "#EF4444" : "#10B981" }}>
                {incomeLoss > 0 ? "−" : "+"}{fmt(Math.abs(incomeLoss))} €/mo
              </span>
            </div>
          </>
        )}

        <div style={{ background: "#EEF2FF", border: "0.5px solid #C7D2FE", borderRadius: "10px", padding: "12px 16px", marginTop: "14px", fontSize: "11px", color: "#6B7280" }}>
          ⚠️ Approximate values for Steuerklasse 1, using 2027 social insurance rates and the 2026 income tax tariff. The allowance is 60% or 67% of the difference in lump-sum net pay (§ 106 SGB III). Actual Kurzarbeitergeld amount is determined by the Bundesagentur für Arbeit. Consult your employer&apos;s HR department for exact figures.
        </div>
      </div>
      <Footer />
    </main>
  );
}
