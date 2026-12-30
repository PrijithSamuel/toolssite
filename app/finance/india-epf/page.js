"use client";
import { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { EPF_WAGE_CEILING, statutoryWages } from "../../lib/indiaTax";

function fmt(n) { return Math.round(n).toLocaleString("en-IN"); }

const EPF_RATE = 0.0825;

// Pay that EPF is worked out on: full basic, or the Labour Codes wage up to the ceiling if that is higher
function epfWages(monthlyBasic, monthlyTotal) {
  return Math.max(monthlyBasic, Math.min(statutoryWages(monthlyBasic, monthlyTotal), EPF_WAGE_CEILING));
}

// Employer pays 12%: 8.33% of wages up to the ceiling goes to EPS, the rest to EPF
function splitEmployer(monthlyWages) {
  const eps = Math.min(monthlyWages, EPF_WAGE_CEILING) * 0.0833;
  return { eps, epf: monthlyWages * 0.12 - eps };
}

export default function IndiaEPF() {
  const [basic, setBasic] = useState("30000");
  const [totalPay, setTotalPay] = useState("");
  const [age, setAge] = useState("28");
  const [retireAge, setRetireAge] = useState("58");
  const [increment, setIncrement] = useState("10");
  const [showTable, setShowTable] = useState(false);

  const basicVal = parseFloat(basic) || 0;
  const totalVal = parseFloat(totalPay) || 0;
  const wagesNow = epfWages(basicVal, totalVal);
  const currentAge = parseInt(age) || 28;
  const retire = parseInt(retireAge) || 58;
  const incr = (parseFloat(increment) || 0) / 100;
  const yearsLeft = Math.max(0, retire - currentAge);

  let balance = 0;
  let totalEmpContrib = 0;
  let totalEmprContrib = 0;
  let totalInterest = 0;
  let currentBasic = basicVal;
  let currentTotal = totalVal;
  const yearRows = [];

  for (let y = 1; y <= yearsLeft; y++) {
    const wages = epfWages(currentBasic, currentTotal);
    const empAnnual = wages * 12 * 0.12;
    const emprEPF = splitEmployer(wages).epf * 12;
    const interestEarned = balance * EPF_RATE;
    balance = balance + empAnnual + emprEPF + interestEarned;
    totalEmpContrib += empAnnual;
    totalEmprContrib += emprEPF;
    totalInterest += interestEarned;
    if (y <= 5 || y === Math.floor(yearsLeft / 2) || y === yearsLeft) {
      yearRows.push({ year: y, age: currentAge + y, basic: Math.round(currentBasic), balance: Math.round(balance) });
    }
    currentBasic *= (1 + incr);
    currentTotal *= (1 + incr);
  }

  const totalCorpus = Math.round(balance);
  const empContrib = Math.round(wagesNow * 0.12);
  const emprContrib = Math.round(splitEmployer(wagesNow).epf);
  const epsContrib = Math.round(splitEmployer(wagesNow).eps);

  return (
    <main className="min-h-screen" style={{ background: "#F5F3FF" }}>
      <Header breadcrumbs={[{ label: "Finance", href: "/finance" }, { label: "EPF Calculator India" }]} />
      <div style={{ maxWidth: "720px", margin: "0 auto", padding: "32px 24px" }}>
        <div style={{ marginBottom: "20px" }}>
          <h1 style={{ fontSize: "26px", fontWeight: "600", color: "#1E1B4B", marginBottom: "4px" }}>EPF Calculator India</h1>
          <p style={{ fontSize: "14px", color: "#6B7280" }}>Employee Provident Fund — 8.25% interest, 12% employee + 12% employer (split between EPF and EPS pension).</p>
        </div>

        <div style={{ background: "white", border: "0.5px solid #E0E7FF", borderRadius: "12px", padding: "24px", marginBottom: "16px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "14px" }}>
            <div>
              <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "5px" }}>Basic Salary + DA (monthly ₹)</label>
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)", color: "#6B7280" }}>₹</span>
                <input type="number" value={basic} onChange={(e) => setBasic(e.target.value)} style={{ width: "100%", border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "10px 12px 10px 26px", outline: "none", background: "white", fontSize: "16px", fontWeight: "500", boxSizing: "border-box" }} />
              </div>
            </div>
            <div>
              <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "5px" }}>Annual Salary Increment (%)</label>
              <div style={{ position: "relative" }}>
                <input type="number" value={increment} onChange={(e) => setIncrement(e.target.value)} style={{ width: "100%", border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "10px 30px 10px 12px", outline: "none", background: "white", fontSize: "16px", boxSizing: "border-box" }} />
                <span style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", color: "#6B7280" }}>%</span>
              </div>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            <div>
              <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "5px" }}>Current Age</label>
              <input type="number" value={age} onChange={(e) => setAge(e.target.value)} style={{ width: "100%", border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "10px 12px", outline: "none", background: "white", fontSize: "16px", boxSizing: "border-box" }} />
            </div>
            <div>
              <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "5px" }}>Retirement Age (default 58)</label>
              <input type="number" value={retireAge} onChange={(e) => setRetireAge(e.target.value)} style={{ width: "100%", border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "10px 12px", outline: "none", background: "white", fontSize: "16px", boxSizing: "border-box" }} />
            </div>
          </div>
          <div style={{ marginTop: "14px" }}>
            <label style={{ fontSize: "12px", fontWeight: "600", color: "#374151", display: "block", marginBottom: "5px" }}>Total monthly pay (₹) <span style={{ color: "#9CA3AF", fontWeight: "400" }}>optional</span></label>
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)", color: "#6B7280" }}>₹</span>
              <input type="number" value={totalPay} onChange={(e) => setTotalPay(e.target.value)} style={{ width: "100%", border: "0.5px solid #C7D2FE", borderRadius: "8px", padding: "10px 12px 10px 26px", outline: "none", background: "white", fontSize: "16px", boxSizing: "border-box" }} />
            </div>
            <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "4px", lineHeight: "1.5" }}>Basic pay, allowances and your employer&apos;s EPF share, without gratuity. If basic pay is less than half of this, the Labour Codes count half of it as your wages for EPF, up to ₹25,000 a month.</div>
          </div>
        </div>

        {basicVal > 0 && (
          <>
            {wagesNow > basicVal && (
              <div style={{ background: "#FFFBEB", border: "0.5px solid #FDE68A", borderRadius: "10px", padding: "12px 16px", marginBottom: "16px", fontSize: "12px", color: "#92400E", lineHeight: "1.6" }}>
                Your basic pay is less than half of your total pay, so EPF is worked out on ₹{fmt(wagesNow)} a month instead of ₹{fmt(basicVal)}.
              </div>
            )}

            <div style={{ background: "white", border: "0.5px solid #E0E7FF", borderRadius: "12px", padding: "16px 20px", marginBottom: "16px" }}>
              <div style={{ fontSize: "13px", fontWeight: "600", color: "#374151", marginBottom: "10px" }}>Monthly Contribution Breakdown</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px" }}>
                {[
                  { label: "Employee EPF (12%)", val: empContrib, color: "#4F46E5" },
                  { label: "Employer EPF (rest of 12%)", val: emprContrib, color: "#6366F1" },
                  { label: "EPS Pension (8.33%, capped)", val: epsContrib, color: "#8B5CF6" },
                  { label: "Total Monthly", val: empContrib + emprContrib + epsContrib, color: "#374151" },
                ].map((i) => (
                  <div key={i.label} style={{ background: "#F8F9FF", borderRadius: "8px", padding: "10px", textAlign: "center" }}>
                    <div style={{ fontSize: "10px", color: "#9CA3AF" }}>{i.label}</div>
                    <div style={{ fontSize: "15px", fontWeight: "700", color: i.color }}>₹{fmt(i.val)}</div>
                  </div>
                ))}
              </div>
            </div>

            {yearsLeft > 0 && (
              <>
                <div style={{ background: "#EEF2FF", border: "0.5px solid #C7D2FE", borderRadius: "12px", padding: "24px", marginBottom: "16px" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 170px), 1fr))", gap: "16px" }}>
                    <div style={{ textAlign: "center" }}>
                      <div style={{ fontSize: "11px", color: "#6366F1", fontWeight: "600", marginBottom: "4px", textTransform: "uppercase" }}>EPF Corpus at {retire}</div>
                      <div style={{ fontSize: "28px", fontWeight: "700", color: "#4F46E5" }}>₹{fmt(totalCorpus)}</div>
                    </div>
                    <div style={{ textAlign: "center", borderLeft: "1px solid #C7D2FE", borderRight: "1px solid #C7D2FE" }}>
                      <div style={{ fontSize: "11px", color: "#374151", fontWeight: "600", marginBottom: "4px", textTransform: "uppercase" }}>Total Interest (8.25%)</div>
                      <div style={{ fontSize: "28px", fontWeight: "700", color: "#10B981" }}>₹{fmt(totalInterest)}</div>
                    </div>
                    <div style={{ textAlign: "center" }}>
                      <div style={{ fontSize: "11px", color: "#374151", fontWeight: "600", marginBottom: "4px", textTransform: "uppercase" }}>Years to Retire</div>
                      <div style={{ fontSize: "28px", fontWeight: "700", color: "#374151" }}>{yearsLeft}</div>
                    </div>
                  </div>
                </div>

                <div style={{ background: "white", border: "0.5px solid #E0E7FF", borderRadius: "12px", overflow: "hidden", marginBottom: "16px" }}>
                  <div style={{ padding: "12px 20px", borderBottom: "0.5px solid #E0E7FF", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "13px", fontWeight: "600", color: "#374151" }}>Growth Milestones</span>
                    <button onClick={() => setShowTable(!showTable)} style={{ fontSize: "12px", color: "#4F46E5", background: "none", border: "none", cursor: "pointer" }}>{showTable ? "Hide ▲" : "Show ▼"}</button>
                  </div>
                  {showTable && yearRows.map((r) => (
                    <div key={r.year} style={{ display: "grid", gridTemplateColumns: "50px 50px 1fr 1fr", padding: "8px 20px", borderBottom: "0.5px solid #F3F4F6", fontSize: "12px" }}>
                      <span style={{ color: "#9CA3AF" }}>Yr {r.year}</span>
                      <span style={{ color: "#9CA3AF" }}>Age {r.age}</span>
                      <span style={{ color: "#374151" }}>Basic ₹{fmt(r.basic)}</span>
                      <span style={{ color: "#4F46E5", fontWeight: "600" }}>₹{fmt(r.balance)}</span>
                    </div>
                  ))}
                </div>
              </>
            )}

            <div style={{ background: "#EEF2FF", border: "0.5px solid #C7D2FE", borderRadius: "10px", padding: "12px 16px", fontSize: "11px", color: "#6B7280" }}>
              ⚠️ EPF interest rate of 8.25% is the rate recommended by EPFO&apos;s board for FY 2025-26. Of the employer&apos;s 12%, 8.33% of wages up to the ₹25,000 wage ceiling goes to EPS (pension) and is not part of your EPF corpus; the rest goes to EPF. Assumes both sides contribute on full basic pay, even above the ceiling, and that the ceiling stays the same. EPS provides a monthly pension; corpus shown is EPF only. EPFO figures may differ slightly.
            </div>
          </>
        )}
      </div>
      <Footer />
    </main>
  );
}
