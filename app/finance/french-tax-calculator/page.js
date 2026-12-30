"use client";
import { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import LastUpdated from "../../components/LastUpdated";
import { BRACKETS, HOUSEHOLDS, calcFrenchTax } from "../../lib/franceTax";

function fmt(n) {
  return Math.round(n).toLocaleString("fr-FR");
}

export default function FrenchTaxCalculator() {
  const [income, setIncome] = useState("50000");
  const [householdId, setHouseholdId] = useState("single");

  const inc = parseFloat(income) || 0;
  const household = HOUSEHOLDS.find((h) => h.id === householdId);
  const { parts } = household;
  const { tax, capAdjustment, decote } = calcFrenchTax(inc, household);
  const netIncome = inc - tax;
  const effectiveRate = inc > 0 ? (tax / inc) * 100 : 0;
  const quotient = inc / parts;

  const appliedBrackets = BRACKETS.filter((b) => quotient > b.min);

  return (
    <main className="min-h-screen" style={{ background: "#F5F3FF" }}>
      <Header breadcrumbs={[{ label: "Finance", href: "/finance" }, { label: "French Tax Calculator" }]} />
      <div style={{ maxWidth: "620px", margin: "0 auto", padding: "32px 24px" }}>
        <div style={{ marginBottom: "24px" }}>
          <h1 style={{ fontSize: "28px", fontWeight: "500", color: "#1E1B4B", marginBottom: "6px" }}>Impôt sur le Revenu 2026</h1>
          <p style={{ fontSize: "14px", color: "#6B7280" }}>Estimate your French income tax (Impôt sur le revenu) due in 2026 on 2025 income.</p>
        </div>
        <LastUpdated date="December 2026 (2026 tax scale)" source="service-public.gouv.fr" sourceUrl="https://www.service-public.gouv.fr/particuliers/vosdroits/F1419" />

        <div style={{ background: "white", border: "0.5px solid #E0E7FF", borderRadius: "12px", padding: "24px", marginBottom: "16px" }}>
          <div style={{ marginBottom: "18px" }}>
            <label style={{ fontSize: "13px", fontWeight: "500", color: "#374151", display: "block", marginBottom: "6px" }}>Revenu net imposable (€) — after the 10% deduction for work expenses</label>
            <input type="number" value={income} onChange={(e) => setIncome(e.target.value)} placeholder="50 000" style={{ width: "100%", border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "12px 14px", outline: "none", background: "white", fontSize: "18px", boxSizing: "border-box" }} />
          </div>
          <div>
            <label style={{ fontSize: "13px", fontWeight: "500", color: "#374151", display: "block", marginBottom: "8px" }}>Situation familiale (parts fiscales)</label>
            <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
              {HOUSEHOLDS.map((p) => (
                <button key={p.id} onClick={() => setHouseholdId(p.id)} style={{ padding: "9px 14px", borderRadius: "8px", border: `0.5px solid ${householdId === p.id ? "#A5B4FC" : "#C7D2FE"}`, background: householdId === p.id ? "#EEF2FF" : "white", textAlign: "left", cursor: "pointer", fontSize: "13px", color: householdId === p.id ? "#4F46E5" : "#374151", fontWeight: householdId === p.id ? "500" : "400" }}>
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {inc > 0 && (
          <>
            <div style={{ background: "#EEF2FF", border: "0.5px solid #C7D2FE", borderRadius: "12px", padding: "24px", marginBottom: "16px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "11px", color: "#6366F1", fontWeight: "500", marginBottom: "4px", textTransform: "uppercase" }}>Impôt estimé</div>
                  <div style={{ fontSize: "28px", fontWeight: "500", color: "#EF4444" }}>{fmt(tax)} €</div>
                </div>
                <div style={{ textAlign: "center", borderLeft: "1px solid #C7D2FE", borderRight: "1px solid #C7D2FE" }}>
                  <div style={{ fontSize: "11px", color: "#6366F1", fontWeight: "500", marginBottom: "4px", textTransform: "uppercase" }}>Taux effectif</div>
                  <div style={{ fontSize: "28px", fontWeight: "500", color: "#4F46E5" }}>{effectiveRate.toFixed(1)}%</div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "11px", color: "#6366F1", fontWeight: "500", marginBottom: "4px", textTransform: "uppercase" }}>Net après impôt</div>
                  <div style={{ fontSize: "28px", fontWeight: "500", color: "#10B981" }}>{fmt(netIncome)} €</div>
                </div>
              </div>
            </div>

            <div style={{ background: "white", border: "0.5px solid #E0E7FF", borderRadius: "12px", padding: "18px 20px" }}>
              <div style={{ fontSize: "13px", fontWeight: "500", color: "#374151", marginBottom: "12px" }}>
                Barème appliqué — Quotient familial: {fmt(quotient)} €
              </div>
              {appliedBrackets.map((b, i) => {
                const taxable = Math.min(quotient, b.max) - b.min;
                const bracketTax = taxable * b.rate * parts;
                return (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "0.5px solid #F3F4F6", fontSize: "12px" }}>
                    <span style={{ color: "#374151" }}>
                      {b.label} sur {fmt(b.min)}€ → {b.max === Infinity ? "+" : fmt(b.max) + "€"}
                    </span>
                    <span style={{ color: b.rate > 0 ? "#EF4444" : "#9CA3AF", fontWeight: b.rate > 0 ? "500" : "400" }}>
                      {b.rate > 0 ? `− ${fmt(bracketTax)} €` : "0 €"}
                    </span>
                  </div>
                );
              })}
              {[
                { label: "Plafonnement du quotient familial (cap on the child benefit)", text: `− ${fmt(capAdjustment)} €`, color: "#EF4444", show: capAdjustment > 0 },
                { label: "Décote (reduction for low tax)", text: `+ ${fmt(decote)} €`, color: "#10B981", show: decote > 0 },
              ].filter((r) => r.show).map((r) => (
                <div key={r.label} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "0.5px solid #F3F4F6", fontSize: "12px" }}>
                  <span style={{ color: "#374151" }}>{r.label}</span>
                  <span style={{ color: r.color, fontWeight: "500" }}>{r.text}</span>
                </div>
              ))}
              <div style={{ fontSize: "11px", color: "#9CA3AF", marginTop: "10px" }}>
                * Estimation basée sur le barème 2026 (revenus 2025), avec plafonnement du quotient familial et décote. Le barème 2027 (revenus 2026) n&apos;était pas encore en vigueur fin décembre 2026. Ne tient pas compte des réductions, crédits d&apos;impôt ou cotisations sociales.
              </div>
            </div>
          </>
        )}
      </div>
      <Footer />
    </main>
  );
}
