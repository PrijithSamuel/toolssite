import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = {
  title: "Free Finance Calculators — Tax Mortgage Salary Tools",
  description: "Free finance calculators for India, Germany, Ireland, Netherlands, UK, Canada, USA, Singapore and Sri Lanka. Tax calculators, mortgage tools, salary calculators.",
};

const tools = [
  { name: "Loan Calculator", description: "Monthly payment, total interest and amortization schedule", href: "/finance/loan-calculator", icon: "🏦" },
  { name: "Compound Interest", description: "Calculate investment growth with compounding interest", href: "/finance/compound-interest", icon: "📈" },
  { name: "Salary Calculator", description: "Break annual salary into monthly, weekly, hourly rates", href: "/finance/salary-calculator", icon: "💰" },
  { name: "Invoice Generator", description: "Create and print professional invoices with line items", href: "/finance/invoice-generator", icon: "🧾" },
  { name: "TVA Calculator 🇫🇷", description: "Calculate French VAT — add or remove tax (HT/TTC)", href: "/finance/vat-calculator", icon: "🇫🇷" },
  { name: "French Tax Calculator 🇫🇷", description: "Estimate your Impôt sur le revenu 2026", href: "/finance/french-tax-calculator", icon: "📋" },
  { name: "Brutto-Netto-Rechner 🇩🇪", description: "German salary calculator — all deductions, Steuerklassen, Bundesland", href: "/finance/brutto-netto", icon: "🇩🇪" },
  { name: "Mehrwertsteuer-Rechner 🇩🇪", description: "German VAT calculator — 19%, 7% rates, Netto ↔ Brutto", href: "/finance/mehrwertsteuer", icon: "🧾" },
  { name: "Notendurchschnitt Rechner 🇩🇪", description: "German grade average calculator with Bavarian formula", href: "/finance/german-grade-calculator", icon: "🎓" },
  { name: "Kurzarbeitergeld-Rechner 🇩🇪", description: "Short-time work allowance calculator (60%/67% net difference)", href: "/finance/kurzarbeit", icon: "⏸️" },
  { name: "Elterngeld-Rechner 🇩🇪", description: "German parental allowance — Basis-Elterngeld & ElterngeldPlus", href: "/finance/elterngeld", icon: "👶" },
  { name: "Irish Income Tax 2027 🇮🇪", description: "PAYE, USC and PRSI calculator — Irish take-home pay", href: "/finance/ireland-tax", icon: "🇮🇪" },
  { name: "Irish VAT Calculator 🇮🇪", description: "Calculate Irish VAT — 23%, 13.5%, 9% rates, add or remove", href: "/finance/ireland-vat", icon: "🧾" },
  { name: "Mortgage Calculator Ireland 🇮🇪", description: "Monthly repayments with Central Bank LTV rules and stamp duty", href: "/finance/ireland-mortgage", icon: "🏠" },
  { name: "Rent Tax Credit Ireland 🇮🇪", description: "Calculate your €1,150 / €2,300 rent tax credit for 2027", href: "/finance/ireland-rent-tax-credit", icon: "🏘️" },
  { name: "Stamp Duty Ireland 🇮🇪", description: "Stamp duty on residential, commercial property and land", href: "/finance/ireland-stamp-duty", icon: "📑" },
  { name: "USC Calculator Ireland 🇮🇪", description: "Universal Social Charge — detailed band-by-band breakdown", href: "/finance/ireland-usc", icon: "📊" },
  { name: "Irish Pension Calculator 🇮🇪", description: "Pension tax relief, net cost and projected pot at retirement", href: "/finance/ireland-pension", icon: "🏦" },
  { name: "Dutch Income Tax 2027 🇳🇱", description: "Bruto netto berekenen — Box 1 tax, heffingskortingen and 30% ruling", href: "/finance/netherlands-tax", icon: "🇳🇱" },
  { name: "BTW Calculator Nederland 🇳🇱", description: "Dutch VAT — 21% / 9% / 0%, excl. and incl. BTW berekenen", href: "/finance/netherlands-btw", icon: "🧾" },
  { name: "30% Ruling Calculator 🇳🇱", description: "Expat scheme tax saving, 27% from 2027, for expats in the Netherlands", href: "/finance/netherlands-30-percent", icon: "💼" },
  { name: "Hypotheek Calculator 🇳🇱", description: "Dutch mortgage — maandlast, renteaftrek and overdrachtsbelasting", href: "/finance/netherlands-mortgage", icon: "🏠" },
  { name: "ZZP Belasting Calculator 🇳🇱", description: "Dutch freelancer tax — winst, MKB-vrijstelling, BTW schedule", href: "/finance/netherlands-zzp", icon: "💻" },
  { name: "Toeslagen Calculator 🇳🇱", description: "Dutch allowances — zorgtoeslag, huurtoeslag, kinderbijslag 2027", href: "/finance/netherlands-toeslagen", icon: "🏛️" },
  { name: "Sri Lanka Salary Calculator 🇱🇰", description: "EPF, ETF and APIT deductions — net take-home salary in LKR", href: "/finance/sri-lanka-salary", icon: "🇱🇰" },
  { name: "EPF ETF Retirement Calculator 🇱🇰", description: "Project EPF/ETF savings at retirement with compound interest", href: "/finance/sri-lanka-epf", icon: "🏦" },
  { name: "Vehicle Import Duty Sri Lanka 🇱🇰", description: "Customs duty, excise, VAT and total landed cost for vehicle imports", href: "/finance/sri-lanka-vehicle", icon: "🚗" },
  { name: "Income Tax Calculator Sri Lanka 🇱🇰", description: "APIT annual PIT slabs — salary, business, rent and interest income 2026/27", href: "/finance/sri-lanka-income-tax", icon: "📊" },
  { name: "Stamp Duty Calculator Sri Lanka 🇱🇰", description: "Stamp duty for property transactions in Sri Lanka", href: "/finance/sri-lanka-stamp-duty", icon: "📑" },
  { name: "Fixed Deposit Calculator Sri Lanka 🇱🇰", description: "FD interest, WHT (10%) and net maturity value", href: "/finance/sri-lanka-fixed-deposit", icon: "🏧" },
  { name: "VAT Calculator Sri Lanka 🇱🇰", description: "Calculate VAT at 18% and SSCL 2.5% — add or remove VAT in LKR", href: "/finance/sri-lanka-vat", icon: "🧾" },
  { name: "Canadian Income Tax 2027 🇨🇦", description: "Federal + provincial tax, CPP and EI — CRA 2027 rates all provinces", href: "/finance/canada-income-tax", icon: "🇨🇦" },
  { name: "GST HST Calculator Canada 🇨🇦", description: "GST, HST and PST for all Canadian provinces and territories 2027", href: "/finance/canada-gst-hst", icon: "🧾" },
  { name: "Canadian Mortgage Calculator 🇨🇦", description: "CMHC insurance, stress test, land transfer tax — all provinces 2027", href: "/finance/canada-mortgage", icon: "🏠" },
  { name: "RRSP Calculator Canada 🇨🇦", description: "Tax refund, contribution room and retirement projection — CRA 2027", href: "/finance/canada-rrsp", icon: "🏦" },
  { name: "TFSA Calculator Canada 🇨🇦", description: "Contribution room, over-contribution check and tax-free growth 2027", href: "/finance/canada-tfsa", icon: "💰" },
  { name: "CPP Benefits Calculator Canada 🇨🇦", description: "Estimate CPP retirement benefit — early, standard and delayed 2027", href: "/finance/canada-cpp", icon: "👴" },
  { name: "HST Reverse Calculator Canada 🇨🇦", description: "Remove HST/GST from receipt total — all provinces, for expense reports", href: "/finance/canada-hst-reverse", icon: "🔄" },
  { name: "Income Tax Calculator India FY 2026-27 🇮🇳", description: "Old vs New Regime — 87A rebate, 80C/80D deductions, cess, monthly TDS", href: "/finance/india-income-tax", icon: "🇮🇳" },
  { name: "GST Calculator India 🇮🇳", description: "CGST + SGST or IGST — add/remove GST at 5%, 18%, 40%", href: "/finance/india-gst", icon: "🧾" },
  { name: "SIP Calculator India 🇮🇳", description: "Mutual fund SIP returns with step-up, wealth gain and year-wise growth", href: "/finance/india-sip", icon: "📈" },
  { name: "HRA Calculator India 🇮🇳", description: "HRA exemption — minimum of 3 conditions, tax saving at your slab", href: "/finance/india-hra", icon: "🏠" },
  { name: "PPF Calculator India 🇮🇳", description: "Public Provident Fund — 7.1% p.a., EEE status, 80C tax benefit", href: "/finance/india-ppf", icon: "🏦" },
  { name: "EPF Calculator India 🇮🇳", description: "Employee Provident Fund — 8.25% interest, retirement corpus projection", href: "/finance/india-epf", icon: "💼" },
  { name: "Gratuity Calculator India 🇮🇳", description: "Gratuity under the Labour Codes, with the 50% wage rule — tax exempt up to ₹20 lakh", href: "/finance/india-gratuity", icon: "📋" },
  { name: "FD Calculator India 🇮🇳", description: "Fixed Deposit returns with TDS (10%) and compounding options", href: "/finance/india-fd", icon: "🏧" },
  { name: "Home Loan EMI Calculator India 🇮🇳", description: "EMI, total interest, amortisation and prepayment savings", href: "/finance/india-home-loan", icon: "🏗️" },
  { name: "CTC to In-Hand Salary Calculator 🇮🇳", description: "Convert CTC offer to monthly take-home — EPF, Professional Tax, Income Tax", href: "/finance/india-ctc", icon: "💰" },
  { name: "Singapore Income Tax 2027 🇸🇬", description: "IRAS YA 2027 progressive rates with reliefs — resident and non-resident", href: "/finance/singapore-income-tax", icon: "🇸🇬" },
  { name: "CPF Calculator Singapore 2027 🇸🇬", description: "CPF contributions, OA/SA/MA allocation and take-home pay — all age groups", href: "/finance/singapore-cpf", icon: "💼" },
  { name: "Stamp Duty Singapore 2027 🇸🇬", description: "BSD and ABSD for all buyer types — Singapore Citizen, PR, Foreigner, Entity", href: "/finance/singapore-stamp-duty", icon: "🏠" },
  { name: "HDB Loan Calculator Singapore 🇸🇬", description: "HDB vs bank loan — MSR, TDSR, CPF usage and side-by-side comparison", href: "/finance/singapore-hdb-loan", icon: "🏗️" },
  { name: "CPF Retirement Sum Singapore 🇸🇬", description: "Project CPF at 55, BRS/FRS/ERS status and CPF LIFE monthly payout", href: "/finance/singapore-cpf-retirement", icon: "🏦" },
  { name: "GST Calculator Singapore 🇸🇬", description: "Singapore GST at 9% — add or remove GST with tourist refund info", href: "/finance/singapore-gst", icon: "🧾" },
  { name: "Property Tax Singapore 2027 🇸🇬", description: "Annual property tax — owner-occupied and non-owner-occupied rates", href: "/finance/singapore-property-tax", icon: "🏛️" },
];

const sectionStyle = { background:"white", border:"0.5px solid #E0E7FF", borderRadius:"12px", padding:"24px", marginBottom:"28px" };
const h2Style = { fontSize:"18px", fontWeight:"500", color:"#1E1B4B", marginBottom:"14px" };
const pStyle = { fontSize:"14px", color:"#4B5563", lineHeight:"1.85", marginBottom:"12px" };
const pLast = { fontSize:"14px", color:"#4B5563", lineHeight:"1.85", margin:0 };

export default function Finance() {
  return (
    <main className="min-h-screen" style={{ background: "#F5F3FF" }}>
      <Header breadcrumbs={[{ label: "Finance" }]} />
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 24px" }}>
        <div style={{ marginBottom: "28px" }}>
          <h1 style={{ fontSize: "28px", fontWeight: "500", color: "#1E1B4B", marginBottom: "6px" }}>Finance Calculators</h1>
          <p style={{ fontSize: "14px", color: "#6B7280" }}>Free online finance tools — no signup required.</p>
        </div>
        <div style={sectionStyle}>
          <h2 style={h2Style}>Free Finance Calculators — Country-Specific Tax, Salary and Mortgage Tools</h2>
          <p style={pStyle}>Financial calculations — particularly tax calculations — are among the most consequential calculations most people perform. An error in understanding your income tax, EMI obligation, or retirement contribution can have significant financial consequences. QuikToolkit&apos;s finance tools are built to provide accurate, formula-transparent calculations using published rates, with official government sources where we can.</p>
          <p style={pStyle}>The country-specific tools cover the tax systems of nine countries: India, Germany, Ireland, the Netherlands, Canada, Singapore, the United States, Sri Lanka, and Ukraine. Each country&apos;s tax system has unique characteristics that make generic calculators inadequate — India&apos;s dual Old and New regime system, Germany&apos;s six Steuerklassen with church tax by state, Ireland&apos;s three-layer PAYE plus USC plus PRSI system, and the Netherlands Box 1 Box 2 Box 3 system with the unique 30% ruling for expats.</p>
          <p style={pLast}>Many of the tax tools show the source of their rates and the date they were last updated. Tax rates change, so check that date and the notes on each tool before you rely on a result. These are reference calculators for financial planning — always confirm important financial decisions with a qualified accountant or financial advisor.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 360px), 1fr))", gap: "12px" }}>
          {tools.map((tool) => (
            <Link key={tool.href} href={tool.href} style={{ background: "white", border: "0.5px solid #E0E7FF", borderRadius: "12px", padding: "20px", textDecoration: "none", display: "flex", alignItems: "flex-start", gap: "14px" }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: "#EEF2FF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px", flexShrink: 0 }}>
                {tool.icon}
              </div>
              <div>
                <div style={{ fontSize: "14px", fontWeight: "500", color: "#1E1B4B", marginBottom: "4px" }}>{tool.name}</div>
                <div style={{ fontSize: "13px", color: "#6B7280" }}>{tool.description}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}
