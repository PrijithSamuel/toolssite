"use client";
import { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import LastUpdated from "../../components/LastUpdated";
import { VEHICLE_TYPES, calcVehicleTax } from "../../lib/sriLankaTax";

function fmt(n) { return Math.round(n).toLocaleString("en-LK"); }



const introStyle = { background:"white", border:"0.5px solid #E0E7FF", borderRadius:"12px", padding:"20px", marginBottom:"20px", fontSize:"14px", color:"#4B5563", lineHeight:"1.85" };

export default function SriLankaVehicle() {
  const [typeVal, setTypeVal] = useState("petrol");
  const [capacity, setCapacity] = useState("1300");
  const [exciseRate, setExciseRate] = useState("3850");
  const [surcharge, setSurcharge] = useState(false);
  const [cifUSD, setCifUSD] = useState("15000");
  const [usdRate, setUsdRate] = useState("320");

  const cifVal = parseFloat(cifUSD) || 0;
  const rate = parseFloat(usdRate) || 320;
  const cifLKR = cifVal * rate;

  const r = calcVehicleTax({
    cif: cifLKR, typeVal, capacity: parseFloat(capacity) || 0, exciseRate: parseFloat(exciseRate) || 0, surcharge,
  });
  const { type, total: totalTax, landed: totalLanded } = r;

  return (
    <main className="min-h-screen" style={{ background: "#F5F3FF" }}>
      <Header breadcrumbs={[{ label: "Finance", href: "/finance" }, { label: "Vehicle Import Tax Sri Lanka" }]} />
      <div style={{ maxWidth: "720px", margin: "0 auto", padding: "32px 24px" }}>
        <div style={{ marginBottom: "20px" }}>
          <h1 style={{ fontSize: "26px", fontWeight: "600", color: "#1E1B4B", marginBottom: "4px" }}>Vehicle Import Duty Calculator Sri Lanka 2027</h1>
          <p style={{ fontSize: "14px", color: "#6B7280" }}>Estimate customs duty, excise, luxury tax, VAT and total landed cost for importing a car.</p>
        </div>
        <LastUpdated date="December 2026" source="list of gazettes (PiX AMP)" sourceUrl="https://pixamp.lk/blog/posts/official-sources-sri-lanka-vehicle-import-taxes-2026/" />

        <div style={introStyle}>
          Importing a vehicle to Sri Lanka involves multiple tax layers that together often exceed the CIF value of the vehicle itself. They include Customs Import Duty (30% of the CIF value for cars), excise duty charged per cc of engine size or per kW of motor power, luxury tax on more expensive cars, Value Added Tax at 18% and the Social Security Contribution Levy at 2.5%. Larger engines pay a higher excise rate per cc. Japanese-manufactured vehicles from auction houses are the most commonly imported category in Sri Lanka, and calculating the total cost before bidding at auction is essential to avoid unexpected expenses at the port of entry.
        </div>

        <div style={{ background: "white", border: "0.5px solid #E0E7FF", borderRadius: "12px", padding: "24px", marginBottom: "16px" }}>
          <div style={{ marginBottom: "18px" }}>
            <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "6px" }}>Fuel type</label>
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
              {VEHICLE_TYPES.map((t) => (
                <button key={t.val} onClick={() => { setTypeVal(t.val); setCapacity(""); setExciseRate(""); }} style={{ flex: 1, padding: "9px", borderRadius: "8px", border: "0.5px solid #C7D2FE", background: typeVal === t.val ? "#4F46E5" : "white", color: typeVal === t.val ? "white" : "#374151", fontSize: "13px", cursor: "pointer", fontWeight: "500" }}>
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            <div>
              <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "6px" }}>{type.unit === "kW" ? "Motor power (kW)" : "Engine size (cc)"}</label>
              <input type="number" min="0" value={capacity} onChange={(e) => setCapacity(e.target.value)} style={{ width: "100%", border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "10px 12px", outline: "none", background: "white", fontSize: "16px", boxSizing: "border-box" }} />
            </div>
            <div>
              <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "6px" }}>Excise rate (Rs. per {type.unit})</label>
              <input type="number" min="0" value={exciseRate} onChange={(e) => setExciseRate(e.target.value)} style={{ width: "100%", border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "10px 12px", outline: "none", background: "white", fontSize: "16px", boxSizing: "border-box" }} />
            </div>
          </div>
          <div style={{ fontSize: "11px", color: "#6B7280", margin: "6px 0 18px" }}>
            The excise rate depends on fuel, size and age. Look it up in Chapter 87 of the Sri Lanka Customs tariff. The starting example, Rs.3,850 per cc, is the reported rate for a petrol car of 1,000–1,300cc.
          </div>

          <div style={{ marginBottom: "18px" }}>
            <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "6px" }}>Add the 50% surcharge on customs duty?</label>
            <div style={{ display: "flex", gap: "8px" }}>
              <button onClick={() => setSurcharge(true)} style={{ flex: 1, padding: "9px", borderRadius: "8px", border: "0.5px solid #C7D2FE", background: surcharge ? "#4F46E5" : "white", color: surcharge ? "white" : "#374151", fontSize: "13px", cursor: "pointer", fontWeight: "500" }}>Yes</button>
              <button onClick={() => setSurcharge(false)} style={{ flex: 1, padding: "9px", borderRadius: "8px", border: "0.5px solid #C7D2FE", background: !surcharge ? "#4F46E5" : "white", color: !surcharge ? "white" : "#374151", fontSize: "13px", cursor: "pointer", fontWeight: "500" }}>No</button>
            </div>
            <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "6px" }}>The last order we found ran until 31 December 2026. Check with Sri Lanka Customs whether it has been extended.</div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            <div>
              <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "5px" }}>CIF Value (USD)</label>
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", fontSize: "13px", color: "#6B7280" }}>$</span>
                <input type="number" value={cifUSD} onChange={(e) => setCifUSD(e.target.value)} placeholder="15000" style={{ width: "100%", border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "10px 12px 10px 28px", outline: "none", background: "white", fontSize: "16px", boxSizing: "border-box" }} />
              </div>
            </div>
            <div>
              <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "5px" }}>USD to LKR Rate</label>
              <input type="number" value={usdRate} onChange={(e) => setUsdRate(e.target.value)} placeholder="320" style={{ width: "100%", border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "10px 12px", outline: "none", background: "white", fontSize: "16px", boxSizing: "border-box" }} />
              {cifVal > 0 && <div style={{ fontSize: "11px", color: "#9CA3AF", marginTop: "3px" }}>CIF in LKR: Rs.{fmt(cifLKR)}</div>}
            </div>
          </div>
        </div>

        {cifLKR > 0 && (
          <>
            <div style={{ background: "#EEF2FF", border: "0.5px solid #C7D2FE", borderRadius: "12px", padding: "24px", marginBottom: "16px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))", gap: "20px" }}>
                <div>
                  <div style={{ fontSize: "11px", color: "#EF4444", fontWeight: "600", marginBottom: "4px", textTransform: "uppercase" }}>Total Taxes</div>
                  <div style={{ fontSize: "34px", fontWeight: "700", color: "#EF4444" }}>Rs.{fmt(totalTax)}</div>
                  <div style={{ fontSize: "11px", color: "#9CA3AF" }}>{cifLKR > 0 ? ((totalTax / cifLKR) * 100).toFixed(0) : 0}% of CIF value</div>
                </div>
                <div>
                  <div style={{ fontSize: "11px", color: "#4F46E5", fontWeight: "600", marginBottom: "4px", textTransform: "uppercase" }}>Total Landed Cost</div>
                  <div style={{ fontSize: "34px", fontWeight: "700", color: "#4F46E5" }}>Rs.{fmt(totalLanded)}</div>
                  <div style={{ fontSize: "11px", color: "#9CA3AF" }}>CIF + all taxes</div>
                </div>
              </div>
            </div>

            <div style={{ background: "white", border: "0.5px solid #E0E7FF", borderRadius: "12px", overflow: "hidden", marginBottom: "16px" }}>
              <div style={{ padding: "10px 20px", fontSize: "11px", fontWeight: "600", color: "#6B7280", background: "#F8F9FF", borderBottom: "0.5px solid #E0E7FF", display: "grid", gridTemplateColumns: "1fr 130px 80px" }}>
                <span>Tax / Duty</span><span style={{ textAlign: "right" }}>Amount (LKR)</span><span style={{ textAlign: "right" }}>Rate</span>
              </div>
              {[
                { label: "CIF Value in LKR", val: cifLKR, rate: "—", color: "#1E1B4B", bold: true },
                { label: "Customs Import Duty (CID)", val: r.cid, rate: "30%", color: "#EF4444" },
                ...(surcharge ? [{ label: "Surcharge on customs duty", val: r.extra, rate: "50% of CID", color: "#F59E0B" }] : []),
                { label: "Excise Duty", val: r.excise, rate: `per ${type.unit}`, color: "#F97316" },
                { label: `Luxury Tax (CIF above Rs.${fmt(type.threshold)})`, val: r.luxury, rate: `${(type.rate * 100).toFixed(0)}%`, color: "#F59E0B" },
                { label: "VAT", val: r.vat, rate: "18%", color: "#8B5CF6" },
                { label: "SSCL", val: r.sscl, rate: "2.5%", color: "#6366F1" },
                { label: "Total Taxes", val: totalTax, rate: "—", color: "#EF4444", bold: true },
                { label: "Total Landed Cost", val: totalLanded, rate: "—", color: "#4F46E5", bold: true },
              ].map((r) => (
                <div key={r.label} style={{ padding: "10px 20px", borderBottom: "0.5px solid #F3F4F6", display: "grid", gridTemplateColumns: "1fr 130px 80px", fontSize: "13px" }}>
                  <span style={{ color: "#374151" }}>{r.label}</span>
                  <span style={{ textAlign: "right", fontWeight: r.bold ? "700" : "500", color: r.color }}>Rs.{fmt(r.val)}</span>
                  <span style={{ textAlign: "right", color: "#9CA3AF", fontSize: "12px" }}>{r.rate}</span>
                </div>
              ))}
            </div>

            <div style={{ background: "#EEF2FF", border: "0.5px solid #C7D2FE", borderRadius: "10px", padding: "12px 16px", fontSize: "11px", color: "#6B7280" }}>
              ⚠️ Rough estimate for cars only. The structure comes from a published list of the 2025 and 2026 gazettes, not from Sri Lanka Customs, and guides disagree on whether the Ports and Airports Levy applies to cars (it is not included here). VAT and SSCL are charged on CIF plus 10%, customs duty, surcharge and excise. Customs fees are not included. Actual duties may vary by vehicle age, condition, and specific customs rulings. Consult Sri Lanka Customs (customs.gov.lk) for exact figures.
            </div>
          </>
        )}
      </div>
      <Footer />
    </main>
  );
}
