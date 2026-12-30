"use client";
import { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import LastUpdated from "../../components/LastUpdated";
import {
  CHILDCARE_TYPES, CHILD_BENEFIT_QUARTER, MAX_RENT, huurtoeslag as calcHuurtoeslag, kinderopvangtoeslag as calcKinderopvang, zorgtoeslag as calcZorgtoeslag,
} from "../../lib/dutchBenefits";

function fmt(n) { return Math.round(n).toLocaleString("nl-NL"); }
function fmtDec(n, d = 2) { return n.toLocaleString("nl-NL", { minimumFractionDigits: d, maximumFractionDigits: d }); }

export default function NetherlandsToeslagen() {
  const [income, setIncome] = useState("35000");
  const [hasPartner, setHasPartner] = useState(false);
  const [partnerIncome, setPartnerIncome] = useState("0");
  const [renting, setRenting] = useState(true);
  const [rent, setRent] = useState("900");
  const [kidsYoung, setKidsYoung] = useState("0");
  const [kidsMiddle, setKidsMiddle] = useState("0");
  const [kidsTeen, setKidsTeen] = useState("0");
  const [careType, setCareType] = useState("daycare");
  const [childcareHours, setChildcareHours] = useState("0");

  const inc = parseFloat(income) || 0;
  const pInc = parseFloat(partnerIncome) || 0;
  const totalIncome = hasPartner ? inc + pInc : inc;
  const rentVal = parseFloat(rent) || 0;
  const count = (v) => Math.max(0, parseInt(v) || 0);
  const careKids = count(kidsYoung) + count(kidsMiddle);
  const childrenNum = careKids + count(kidsTeen);
  const people = 1 + (hasPartner ? 1 : 0) + childrenNum;
  const ccHours = parseFloat(childcareHours) || 0;

  const zorgtoeslag = calcZorgtoeslag(totalIncome, hasPartner);
  const zorgEligible = zorgtoeslag > 0;
  const huurtoeslag = renting ? calcHuurtoeslag(totalIncome, rentVal, people) : 0;
  const huurEligible = huurtoeslag > 0;
  const kinderbijslag = (count(kidsYoung) * CHILD_BENEFIT_QUARTER.young + count(kidsMiddle) * CHILD_BENEFIT_QUARTER.middle + count(kidsTeen) * CHILD_BENEFIT_QUARTER.teen) / 3;
  const kinderopvangtoeslag = calcKinderopvang(totalIncome, careKids, ccHours, careType);

  const totalMonthly = zorgtoeslag + huurtoeslag + kinderbijslag + kinderopvangtoeslag;
  const totalAnnual = totalMonthly * 12;

  const toeslagen = [
    {
      name: "Zorgtoeslag",
      desc: "Healthcare allowance",
      monthly: zorgtoeslag,
      eligible: zorgEligible,
      reason: "Income too high",
      color: "#4F46E5",
    },
    {
      name: "Huurtoeslag",
      desc: "Rent allowance",
      monthly: huurtoeslag,
      eligible: huurEligible,
      reason: !renting ? "Only for renters" : "Income too high or rent too low",
      note: rentVal > MAX_RENT && renting ? `Rent counts up to €${fmtDec(MAX_RENT)}` : null,
      color: "#6366F1",
    },
    {
      name: "Kinderbijslag",
      desc: `Child benefit (${childrenNum} child${childrenNum !== 1 ? "ren" : ""})`,
      monthly: kinderbijslag,
      eligible: childrenNum > 0,
      reason: childrenNum === 0 ? "Enter number of children" : null,
      color: "#10B981",
      note: "No income test — 2026 amounts",
    },
    {
      name: "Kinderopvangtoeslag",
      desc: "Childcare allowance",
      monthly: kinderopvangtoeslag,
      eligible: careKids > 0 && ccHours > 0,
      reason: careKids === 0 ? "Requires children aged 0–11" : ccHours === 0 ? "Enter weekly childcare hours" : null,
      color: "#8B5CF6",
    },
  ];

  return (
    <main className="min-h-screen" style={{ background: "#F5F3FF" }}>
      <Header breadcrumbs={[{ label: "Finance", href: "/finance" }, { label: "Toeslagen Calculator" }]} />
      <div style={{ maxWidth: "720px", margin: "0 auto", padding: "32px 24px" }}>
        <div style={{ marginBottom: "20px" }}>
          <h1 style={{ fontSize: "26px", fontWeight: "600", color: "#1E1B4B", marginBottom: "4px" }}>Toeslagen Calculator Nederland 2027</h1>
          <p style={{ fontSize: "14px", color: "#6B7280" }}>Check which Dutch government allowances (toeslagen) you qualify for and estimate your monthly amounts.</p>
        </div>
        <LastUpdated date="December 2026 (2027 amounts)" source="Dienst Toeslagen" sourceUrl="https://www.belastingdienst.nl/wps/wcm/connect/nl/toeslagen-2027/topics/veranderingen-toeslagen-2027" />

        <div style={{ background: "white", border: "0.5px solid #E0E7FF", borderRadius: "12px", padding: "24px", marginBottom: "16px" }}>
          <div style={{ marginBottom: "16px" }}>
            <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "5px" }}>Jaarinkomen / Annual income (€)</label>
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "#6B7280" }}>€</span>
              <input type="number" value={income} onChange={(e) => setIncome(e.target.value)} style={{ width: "100%", border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "11px 12px 11px 26px", outline: "none", background: "white", fontSize: "18px", fontWeight: "500", boxSizing: "border-box" }} />
            </div>
          </div>

          <div style={{ marginBottom: "16px" }}>
            <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "6px" }}>Partner / Toeslagpartner?</label>
            <div style={{ display: "flex", gap: "8px" }}>
              <button onClick={() => setHasPartner(false)} style={{ flex: 1, padding: "8px", borderRadius: "8px", border: "0.5px solid #C7D2FE", background: !hasPartner ? "#4F46E5" : "white", color: !hasPartner ? "white" : "#374151", fontSize: "13px", cursor: "pointer", fontWeight: "500" }}>No partner</button>
              <button onClick={() => setHasPartner(true)} style={{ flex: 1, padding: "8px", borderRadius: "8px", border: "0.5px solid #C7D2FE", background: hasPartner ? "#4F46E5" : "white", color: hasPartner ? "white" : "#374151", fontSize: "13px", cursor: "pointer", fontWeight: "500" }}>With partner</button>
            </div>
          </div>

          {hasPartner && (
            <div style={{ marginBottom: "16px" }}>
              <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "5px" }}>Partner annual income (€)</label>
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "#6B7280" }}>€</span>
                <input type="number" value={partnerIncome} onChange={(e) => setPartnerIncome(e.target.value)} style={{ width: "100%", border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "10px 12px 10px 26px", outline: "none", background: "white", fontSize: "16px", boxSizing: "border-box" }} />
              </div>
              <div style={{ fontSize: "11px", color: "#9CA3AF", marginTop: "3px" }}>Combined income: €{fmt(totalIncome)}</div>
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "16px" }}>
            <div>
              <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "6px" }}>Housing situation</label>
              <div style={{ display: "flex", gap: "6px" }}>
                <button onClick={() => setRenting(true)} style={{ flex: 1, padding: "8px", borderRadius: "8px", border: "0.5px solid #C7D2FE", background: renting ? "#4F46E5" : "white", color: renting ? "white" : "#374151", fontSize: "12px", cursor: "pointer" }}>Huurder</button>
                <button onClick={() => setRenting(false)} style={{ flex: 1, padding: "8px", borderRadius: "8px", border: "0.5px solid #C7D2FE", background: !renting ? "#4F46E5" : "white", color: !renting ? "white" : "#374151", fontSize: "12px", cursor: "pointer" }}>Eigenaar</button>
              </div>
            </div>
            {renting && (
              <div>
                <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "5px" }}>Monthly rent (€)</label>
                <div style={{ position: "relative" }}>
                  <span style={{ position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)", color: "#6B7280", fontSize: "13px" }}>€</span>
                  <input type="number" value={rent} onChange={(e) => setRent(e.target.value)} style={{ width: "100%", border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "10px 12px 10px 24px", outline: "none", background: "white", fontSize: "14px", boxSizing: "border-box" }} />
                </div>
              </div>
            )}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px", marginBottom: "16px" }}>
              <div>
                <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "6px" }}>Children 0–5</label>
                <input type="number" min="0" value={kidsYoung} onChange={(e) => setKidsYoung(e.target.value)} style={{ width: "100%", border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "10px 12px", outline: "none", background: "white", fontSize: "16px", boxSizing: "border-box" }} />
              </div>
              <div>
                <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "6px" }}>Children 6–11</label>
                <input type="number" min="0" value={kidsMiddle} onChange={(e) => setKidsMiddle(e.target.value)} style={{ width: "100%", border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "10px 12px", outline: "none", background: "white", fontSize: "16px", boxSizing: "border-box" }} />
              </div>
              <div>
                <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "6px" }}>Children 12–17</label>
                <input type="number" min="0" value={kidsTeen} onChange={(e) => setKidsTeen(e.target.value)} style={{ width: "100%", border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "10px 12px", outline: "none", background: "white", fontSize: "16px", boxSizing: "border-box" }} />
              </div>
          </div>
          {careKids > 0 && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
              <div>
                <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "6px" }}>Childcare hours per week, per child (0–11)</label>
                <input type="number" min="0" value={childcareHours} onChange={(e) => setChildcareHours(e.target.value)} style={{ width: "100%", border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "10px 12px", outline: "none", background: "white", fontSize: "16px", boxSizing: "border-box" }} />
              </div>
              <div>
                <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "6px" }}>Type of childcare</label>
                <select value={careType} onChange={(e) => setCareType(e.target.value)} style={{ width: "100%", border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "10px 12px", outline: "none", background: "white", fontSize: "16px", boxSizing: "border-box" }}>
                  {Object.entries(CHILDCARE_TYPES).map(([id, t]) => <option key={id} value={id}>{t.label}</option>)}
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        <div style={{ background: "#EEF2FF", border: "0.5px solid #C7D2FE", borderRadius: "12px", padding: "20px 24px", marginBottom: "16px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "6px" }}>
            <div>
              <div style={{ fontSize: "11px", color: "#6366F1", fontWeight: "600", marginBottom: "4px", textTransform: "uppercase" }}>Totaal toeslagen / maand</div>
              <div style={{ fontSize: "40px", fontWeight: "700", color: "#4F46E5" }}>€{fmt(totalMonthly)}</div>
            </div>
            <div>
              <div style={{ fontSize: "11px", color: "#6366F1", fontWeight: "600", marginBottom: "4px", textTransform: "uppercase" }}>Per jaar</div>
              <div style={{ fontSize: "40px", fontWeight: "700", color: "#6366F1" }}>€{fmt(totalAnnual)}</div>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "16px" }}>
          {toeslagen.map((t) => (
            <div key={t.name} style={{ background: "white", border: `0.5px solid ${t.eligible ? "#E0E7FF" : "#F3F4F6"}`, borderRadius: "12px", padding: "16px 20px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "3px" }}>
                    <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: t.eligible ? t.color : "#D1D5DB", flexShrink: 0 }} />
                    <span style={{ fontSize: "14px", fontWeight: "600", color: t.eligible ? "#1E1B4B" : "#9CA3AF" }}>{t.name}</span>
                    {t.note && <span style={{ fontSize: "10px", background: "#ECFDF5", color: "#065F46", padding: "2px 6px", borderRadius: "4px", fontWeight: "500" }}>{t.note}</span>}
                  </div>
                  <div style={{ fontSize: "12px", color: "#6B7280", marginLeft: "18px" }}>{t.desc}</div>
                  {!t.eligible && t.reason && (
                    <div style={{ fontSize: "11px", color: "#EF4444", marginLeft: "18px", marginTop: "3px" }}>✗ {t.reason}</div>
                  )}
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ fontSize: "22px", fontWeight: "700", color: t.eligible ? t.color : "#D1D5DB" }}>
                    {t.eligible ? `€${fmt(t.monthly)}/mo` : "—"}
                  </div>
                  {t.eligible && t.monthly > 0 && (
                    <div style={{ fontSize: "11px", color: "#9CA3AF" }}>€{fmt(t.monthly * 12)}/year</div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: "#EEF2FF", border: "0.5px solid #C7D2FE", borderRadius: "10px", padding: "12px 16px", fontSize: "11px", color: "#6B7280" }}>
          ⚠️ Indicatieve berekening met bedragen voor 2027. Voor kinderbijslag zijn de bedragen van de tweede helft van 2026 gebruikt, omdat de SVB de bedragen voor 2027 nog niet had gepubliceerd. Kinderopvangtoeslag geldt alleen als jij en je partner werken, en over maximaal €11,60 (dagopvang), €10,31 (BSO) of €8,77 (gastouder) per uur en 230 uur per maand per kind. Er gelden vermogensgrenzen, en andere regels als iedereen in huis jonger is dan 21. Maak een proefberekening bij de Dienst Toeslagen voor je exacte bedrag. Vraag toeslagen aan via toeslagen.nl of de DigiD app. Toeslagen worden verrekend op basis van je definitieve jaarinkomen.
        </div>
      </div>
      <Footer />
    </main>
  );
}
