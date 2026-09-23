import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../components/Icons";
import { COMPANY_INFO, EMPLOYER_FEE_SCHEDULE, EMPLOYER_REQUIREMENTS } from "../data";

const INDUSTRIES = [
  { icon: "heart", name: "Healthcare & Nursing", roles: "Registered Nurses, Healthcare Assistants, Midwives, Doctors, Pharmacists" },
  { icon: "cpu", name: "Technology & IT", roles: "Software Engineers, Cybersecurity Analysts, Cloud Architects, DevOps, Data Scientists" },
  { icon: "zap", name: "Engineering & Construction", roles: "Civil, Structural, Mechanical & Electrical Engineers, Project Managers" },
  { icon: "book", name: "Education & Teaching", roles: "Secondary Teachers, Special Needs Educators, University Lecturers, Tutors" },
  { icon: "briefcase", name: "Finance & Accounting", roles: "Chartered Accountants, Financial Analysts, Auditors, Tax Advisors" },
  { icon: "truck", name: "Logistics & Supply Chain", roles: "HGV Drivers, Warehouse Managers, Supply Chain Analysts, Freight Coordinators" },
  { icon: "home", name: "Hospitality & Catering", roles: "Head Chefs, Restaurant Managers, Hotel Staff, Food Service Workers" },
  { icon: "shield", name: "Security & Compliance", roles: "Security Officers, Compliance Managers, Risk Analysts, SIA Licensed Guards" },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Register Your Company",
    desc: "Create a verified employer profile in under 5 minutes. Submit your organization credentials, staffing requirements, and target role specifications.",
    icon: "building",
  },
  {
    step: "02",
    title: "Browse Pre-Screened Talent",
    desc: "Access our exclusive pool of internationally verified professionals — each candidate has completed a 12-stage vetting process including CV enhancement, technical competency assessment, and pre-interview screening.",
    icon: "users",
  },
  {
    step: "03",
    title: "Select & Interview Candidates",
    desc: "Review full candidate profiles, credentials, and assessment reports. Schedule direct hiring panel video interviews through your employer dashboard — we coordinate everything.",
    icon: "video",
  },
  {
    step: "04",
    title: "Fee Settlement per Schedule",
    desc: "Transparent placement fee as per our official Professional Recruitment Fee Schedule. No upfront search fees or monthly retainers — fees apply only upon confirmed candidate selection.",
    icon: "creditCard",
    highlight: true,
  },
  {
    step: "05",
    title: "Deployment & Placement Guarantee",
    desc: "OARL coordinates the deployment pipeline — Certificate of Sponsorship (CoS), visa guidance, relocation support, and a 60-day placement replacement guarantee.",
    icon: "plane",
  },
];

export default function ForEmployers() {
  const [formData, setFormData] = useState({
    companyName: "",
    contactPerson: "",
    email: "",
    phone: "",
    country: "United Kingdom",
    industry: "Healthcare & Medical",
    targetRole: "",
    vacanciesCount: "1 - 5",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [activeIndustry, setActiveIndustry] = useState(0);

  // Fee schedule state
  const [selectedFeeCategory, setSelectedFeeCategory] = useState("All");
  const [feeSearch, setFeeSearch] = useState("");
  const [calcPosition, setCalcPosition] = useState("Registered General Nurse");
  const [calcCount, setCalcCount] = useState(2);

  const categories = useMemo(() => {
    const cats = ["All", ...new Set(EMPLOYER_FEE_SCHEDULE.map((item) => item.category))];
    return cats;
  }, []);

  const filteredFeeSchedule = useMemo(() => {
    return EMPLOYER_FEE_SCHEDULE.filter((item) => {
      const matchesCategory = selectedFeeCategory === "All" || item.category === selectedFeeCategory;
      const matchesSearch = item.position.toLowerCase().includes(feeSearch.toLowerCase()) ||
        item.description.toLowerCase().includes(feeSearch.toLowerCase()) ||
        item.category.toLowerCase().includes(feeSearch.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedFeeCategory, feeSearch]);

  const handleSelectRoleForEnquiry = (roleName) => {
    setFormData((prev) => ({
      ...prev,
      targetRole: roleName,
      message: `We are looking to recruit ${roleName}(s) under the OARL fee schedule. Please provide shortlisted candidates.`,
    }));
    const enquiryEl = document.getElementById("employer-enquiry");
    if (enquiryEl) {
      enquiryEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      {/* =====================================================================
          HERO SECTION
          ===================================================================== */}
      <section style={{
        background: "linear-gradient(135deg, #060d19 0%, #0f2038 50%, #091525 100%)",
        color: "#ffffff",
        padding: "5.5rem 0 4rem",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* decorative grid */}
        <div style={{
          position: "absolute", inset: 0, opacity: 0.04,
          backgroundImage: "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }} />

        <div className="container" style={{ position: "relative" }}>
          <div className="hero-employer-grid">
            <div>
              <span style={{
                display: "inline-flex", alignItems: "center", gap: "0.5rem",
                fontSize: "0.8125rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em",
                color: "var(--gold-400)", marginBottom: "1.25rem",
                background: "rgba(207,168,78,0.12)", border: "1px solid rgba(207,168,78,0.3)",
                padding: "0.35rem 0.85rem", borderRadius: "20px",
              }}>
                <Icon name="building" size={14} /> Enterprise Staffing Solutions
              </span>

              <h1 style={{ fontSize: "clamp(2.4rem, 4vw, 3.25rem)", fontWeight: 900, lineHeight: 1.15, color: "#ffffff", marginBottom: "1.25rem" }}>
                Hire Pre-Screened International Professionals for Your Organisation
              </h1>

              <p style={{ fontSize: "1.125rem", color: "var(--slate-300)", lineHeight: 1.7, marginBottom: "2rem", maxWidth: "540px" }}>
                Access deployment-ready talent from Nigeria and across Africa — fully credential-verified, CoS-ready, and skilled across 30+ specialist disciplines. Transparent fee schedule per successful placement with zero upfront search costs.
              </p>

              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <Link to="/employer/register" className="btn btn-gold" style={{ fontSize: "1rem", padding: "0.85rem 2rem" }}>
                  <Icon name="building" size={18} /> Register as an Employer
                </Link>
                <a href="#fee-schedule" className="btn btn-outline-white" style={{ fontSize: "1rem", padding: "0.85rem 2rem" }}>
                  <Icon name="creditCard" size={18} /> View Fee Schedule
                </a>
              </div>
            </div>

            {/* Pricing Card */}
            <div style={{
              background: "linear-gradient(135deg, rgba(207,168,78,0.15) 0%, rgba(207,168,78,0.05) 100%)",
              border: "2px solid rgba(207,168,78,0.5)",
              borderRadius: "20px",
              padding: "2.5rem",
              backdropFilter: "blur(10px)",
              boxShadow: "0 20px 50px rgba(0, 0, 0, 0.4)",
            }}>
              <div style={{ textAlign: "center", marginBottom: "1.75rem" }}>
                <div style={{ fontSize: "0.8125rem", color: "var(--gold-400)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.5rem" }}>
                  Official Placement Tariff
                </div>
                <div style={{ fontSize: "2.5rem", fontWeight: 900, color: "var(--gold-400)", lineHeight: 1.1 }}>
                  Pay Per Hire
                </div>
                <div style={{ fontSize: "0.9375rem", color: "#ffffff", fontWeight: 700, marginTop: "0.35rem" }}>
                  From £1,500 – £7,500 per Candidate
                </div>
                <div style={{ fontSize: "0.8125rem", color: "#94a3b8", marginTop: "0.2rem" }}>
                  Zero Upfront Costs • Pay Only When Placed
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", marginBottom: "2rem" }}>
                {[
                  "No subscription fees or monthly retainers",
                  "Defined fee schedule across 30 specialist roles",
                  "Full 12-stage candidate assessment included",
                  "CoS & Visa documentation support",
                  "Relocation coordination & pre-departure briefing",
                  "60-day placement replacement guarantee",
                  "Dedicated OARL employer account manager",
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.65rem", fontSize: "0.875rem", color: "#e2e8f0" }}>
                    <Icon name="checkCircle" size={17} color="var(--emerald-400)" style={{ flexShrink: 0, marginTop: "1px" }} />
                    {item}
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                <a href="#fee-schedule" className="btn btn-gold w-full" style={{ fontSize: "0.95rem", padding: "0.85rem", justifyContent: "center" }}>
                  <Icon name="fileText" size={16} /> Explore 30+ Role Fee Schedule
                </a>
                <Link to="/employer/register" className="btn btn-outline-white w-full" style={{ fontSize: "0.9rem", padding: "0.75rem", justifyContent: "center" }}>
                  Register Employer Account
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          TRUST STATS RIBBON
          ===================================================================== */}
      <section style={{ background: "#0a1628", borderBottom: "1px solid rgba(255,255,255,0.07)", padding: "1.75rem 0" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "0", textAlign: "center" }}>
            {[
              { value: "500+", label: "Professionals Placed" },
              { value: "30 Roles", label: "Fee Schedule Listed" },
              { value: "7 Countries", label: "Destination Reach" },
              { value: "Zero Upfront", label: "Pay Only on Hire" },
              { value: "60-Day", label: "Placement Guarantee" },
            ].map((stat, i) => (
              <div key={i} style={{ padding: "0.5rem 1rem", borderRight: i < 4 ? "1px solid rgba(255,255,255,0.08)" : "none" }}>
                <div style={{ fontSize: "1.65rem", fontWeight: 900, color: "var(--gold-400)" }}>{stat.value}</div>
                <div style={{ fontSize: "0.75rem", color: "var(--slate-400)", textTransform: "uppercase", letterSpacing: "0.06em", marginTop: "0.15rem" }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          HOW IT WORKS
          ===================================================================== */}
      <section id="how-it-works" className="section" style={{ background: "#f8fafc" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <span className="eyebrow"><Icon name="compass" size={15} /> Simple Process</span>
            <h2 className="section-title">How OARL Employer Staffing Works</h2>
            <p className="section-subtitle">
              From registration to your new team member's first day — a fully managed end-to-end international recruitment service.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {HOW_IT_WORKS.map((step, i) => (
              <div
                key={i}
                style={{
                  display: "grid",
                  gridTemplateColumns: "80px 1fr",
                  gap: "1.5rem",
                  padding: "1.75rem 2rem",
                  background: step.highlight ? "linear-gradient(135deg, #0a1628 0%, #162c4d 100%)" : "#ffffff",
                  border: step.highlight ? "2px solid rgba(207,168,78,0.5)" : "1px solid var(--slate-200)",
                  borderRadius: "14px",
                  alignItems: "flex-start",
                  boxShadow: step.highlight ? "0 4px 24px rgba(207,168,78,0.15)" : "var(--shadow-sm)",
                }}
              >
                <div style={{ textAlign: "center" }}>
                  <div style={{
                    width: "52px", height: "52px", borderRadius: "50%",
                    background: step.highlight ? "rgba(207,168,78,0.2)" : "var(--navy-50)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    margin: "0 auto 0.35rem auto",
                  }}>
                    <Icon name={step.icon} size={22} color={step.highlight ? "var(--gold-400)" : "var(--navy-700)"} />
                  </div>
                  <div style={{ fontSize: "0.6875rem", fontWeight: 800, color: step.highlight ? "var(--gold-400)" : "var(--slate-400)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                    Step {step.step}
                  </div>
                </div>
                <div>
                  <h3 style={{ fontSize: "1.2rem", fontWeight: 800, color: step.highlight ? "#ffffff" : "var(--navy-950)", marginBottom: "0.5rem" }}>
                    {step.title}
                    {step.highlight && <span style={{ marginLeft: "0.75rem", fontSize: "0.75rem", background: "rgba(207,168,78,0.25)", color: "var(--gold-400)", padding: "0.2rem 0.6rem", borderRadius: "20px", border: "1px solid rgba(207,168,78,0.4)", fontWeight: 700 }}>Flat Fee</span>}
                  </h3>
                  <p style={{ color: step.highlight ? "var(--slate-300)" : "var(--slate-600)", fontSize: "0.9375rem", lineHeight: 1.65, margin: 0 }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          EMPLOYER REQUIREMENTS (COMPLIANCE & SPONSORSHIP STANDARDS)
          ===================================================================== */}
      <section id="employer-requirements" className="section section-dark" style={{
        background: "linear-gradient(180deg, #071322 0%, #0c1e36 100%)",
        borderTop: "3px solid var(--gold-400)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
        padding: "5rem 0",
      }}>
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "780px", margin: "0 auto 3.5rem auto" }}>
            <span className="eyebrow" style={{ color: "var(--gold-400)", background: "rgba(207, 168, 78, 0.15)", border: "1px solid rgba(207, 168, 78, 0.35)", padding: "0.35rem 0.85rem", borderRadius: "20px" }}>
              <Icon name="shieldCheck" size={15} /> Statutory Compliance & Governance
            </span>
            <h2 className="section-title" style={{ color: "#ffffff", fontSize: "clamp(2rem, 3.5vw, 2.75rem)", fontWeight: 900, marginTop: "0.75rem" }}>
              Sponsoring Employer Requirements
            </h2>
            <p className="section-subtitle" style={{ color: "var(--slate-300)", fontSize: "1.05rem", lineHeight: 1.7 }}>
              To maintain ethical international recruitment, uphold regulatory compliance, and protect our candidates, all hiring organizations partnering with <strong>{COMPANY_INFO.name}</strong> must meet the following mandatory sponsorship standards:
            </p>
          </div>

          <div className="employer-requirements-grid">
            {EMPLOYER_REQUIREMENTS.map((req) => (
              <div
                key={req.code}
                style={{
                  background: "rgba(15, 31, 56, 0.75)",
                  border: "1px solid rgba(207, 168, 78, 0.3)",
                  borderRadius: "16px",
                  padding: "2rem 1.75rem",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 10px 30px rgba(0, 0, 0, 0.35)",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.borderColor = "var(--gold-400)";
                  e.currentTarget.style.boxShadow = "0 15px 40px rgba(207, 168, 78, 0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.borderColor = "rgba(207, 168, 78, 0.3)";
                  e.currentTarget.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.35)";
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.25rem" }}>
                    <div style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "12px",
                      background: "rgba(207, 168, 78, 0.15)",
                      color: "var(--gold-400)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "1px solid rgba(207, 168, 78, 0.4)",
                    }}>
                      <Icon name={req.icon} size={22} />
                    </div>
                    <span style={{
                      fontFamily: "var(--font-mono, monospace)",
                      fontSize: "0.75rem",
                      fontWeight: 800,
                      color: "var(--gold-400)",
                      background: "rgba(207, 168, 78, 0.12)",
                      padding: "0.25rem 0.6rem",
                      borderRadius: "6px",
                      border: "1px solid rgba(207, 168, 78, 0.25)",
                    }}>
                      {req.code}
                    </span>
                  </div>

                  <h3 style={{ color: "#ffffff", fontSize: "1.2rem", fontWeight: 800, lineHeight: 1.3, marginBottom: "0.75rem" }}>
                    {req.title}
                  </h3>

                  <p style={{ color: "#cbd5e1", fontSize: "0.9rem", lineHeight: 1.6, marginBottom: "1rem", fontWeight: 500 }}>
                    {req.summary}
                  </p>
                </div>

                <div style={{
                  background: "rgba(6, 15, 28, 0.6)",
                  borderRadius: "10px",
                  padding: "1rem",
                  borderLeft: "3px solid var(--gold-400)",
                  fontSize: "0.8125rem",
                  color: "#94a3b8",
                  lineHeight: 1.55,
                }}>
                  {req.details}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Notice Banner */}
          <div style={{
            marginTop: "3rem",
            background: "linear-gradient(135deg, rgba(207, 168, 78, 0.15) 0%, rgba(16, 42, 77, 0.3) 100%)",
            border: "1px dashed rgba(207, 168, 78, 0.45)",
            borderRadius: "16px",
            padding: "1.5rem 2rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1.25rem",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "#22c55e", color: "#040812", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900 }}>
                ✓
              </div>
              <div>
                <strong style={{ color: "#ffffff", fontSize: "0.95rem", display: "block" }}>
                  Need assistance with your UK Home Office Sponsor Licence application?
                </strong>
                <span style={{ color: "#cbd5e1", fontSize: "0.8125rem" }}>
                  Our corporate advisory desk liaises with accredited immigration specialists to support employer licence readiness.
                </span>
              </div>
            </div>
            <a
              href={COMPANY_INFO.whatsappLink || `https://wa.me/${COMPANY_INFO.whatsapp.replace(/[^0-9]/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
              style={{ fontSize: "0.85rem", padding: "0.6rem 1.25rem" }}
            >
              <Icon name="messageSquare" size={15} />
              <span>Consult Advisory Desk</span>
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          PROFESSIONAL RECRUITMENT FEE SCHEDULE PER SUCCESSFUL CANDIDATE
          (Placed directly under Employer Requirements)
          ===================================================================== */}
      <section id="fee-schedule" className="section" style={{
        background: "#ffffff",
        padding: "5.5rem 0",
        position: "relative",
      }}>
        <div className="container">
          
          {/* Header */}
          <div style={{ textAlign: "center", maxWidth: "820px", margin: "0 auto 3rem auto" }}>
            <span className="eyebrow" style={{ background: "rgba(5, 75, 58, 0.08)", color: "#054B3A", border: "1px solid rgba(5, 75, 58, 0.2)", padding: "0.35rem 0.85rem", borderRadius: "20px" }}>
              <Icon name="award" size={15} /> Transparent Placement Tariff
            </span>
            <h2 className="section-title" style={{ fontSize: "clamp(2rem, 3.8vw, 2.75rem)", fontWeight: 900, color: "var(--navy-950)", marginTop: "0.75rem" }}>
              Professional Recruitment Fee Schedule
            </h2>
            <div style={{
              display: "inline-block",
              background: "linear-gradient(135deg, #F3C644 0%, #D4AF37 50%, #B58D34 100%)",
              color: "#00281F",
              fontWeight: 800,
              fontSize: "0.85rem",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              padding: "0.35rem 1rem",
              borderRadius: "20px",
              marginTop: "0.5rem",
              marginBottom: "1rem",
            }}>
              Per Successful Candidate • Olorunayo Afigbeirinajo Recruitment Limited
            </div>
            <p className="section-subtitle" style={{ fontSize: "1rem", color: "var(--slate-600)", lineHeight: 1.7, margin: 0 }}>
              Fees are payable strictly upon confirmed candidate selection and sponsorship documentation readiness. All placements include candidate credential verification, technical competency assessment, and our <strong>60-day placement replacement guarantee</strong>.
            </p>
          </div>

          {/* Interactive Search & Category Filter Controls */}
          <div style={{
            background: "var(--slate-50)",
            border: "1px solid var(--slate-200)",
            borderRadius: "18px",
            padding: "1.5rem",
            marginBottom: "2.5rem",
            boxShadow: "0 4px 15px rgba(0,0,0,0.03)",
          }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1rem", alignItems: "center", marginBottom: "1.25rem" }}>
              
              {/* Search Bar */}
              <div style={{ position: "relative" }}>
                <Icon name="search" size={18} color="var(--slate-400)" style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)" }} />
                <input
                  type="text"
                  placeholder="Search role, qualification, or fee (e.g., Nurse, Doctor, £2,500, Care)..."
                  value={feeSearch}
                  onChange={(e) => setFeeSearch(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "0.75rem 1rem 0.75rem 2.6rem",
                    borderRadius: "10px",
                    border: "1px solid var(--slate-300)",
                    fontSize: "0.9375rem",
                    background: "#ffffff",
                  }}
                />
              </div>

              {/* Counter Indicator */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "0.75rem" }}>
                <span style={{ fontSize: "0.85rem", color: "var(--slate-600)", fontWeight: 600 }}>
                  Showing <strong>{filteredFeeSchedule.length}</strong> of <strong>{EMPLOYER_FEE_SCHEDULE.length}</strong> Positions
                </span>
                {feeSearch && (
                  <button
                    onClick={() => setFeeSearch("")}
                    style={{ fontSize: "0.75rem", background: "var(--slate-200)", border: "none", padding: "0.25rem 0.5rem", borderRadius: "6px", cursor: "pointer" }}
                  >
                    Clear Search
                  </button>
                )}
              </div>
            </div>

            {/* Category Filter Pills */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedFeeCategory(cat)}
                  style={{
                    padding: "0.45rem 0.9rem",
                    borderRadius: "20px",
                    fontSize: "0.8125rem",
                    fontWeight: 700,
                    border: selectedFeeCategory === cat ? "1px solid #00382B" : "1px solid var(--slate-300)",
                    background: selectedFeeCategory === cat ? "#00382B" : "#ffffff",
                    color: selectedFeeCategory === cat ? "#ffffff" : "var(--slate-700)",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Fee Schedule Grid */}
          <div className="fee-schedule-grid" style={{ marginBottom: "3.5rem" }}>
            {filteredFeeSchedule.map((item) => (
              <div
                key={item.position}
                style={{
                  background: "#ffffff",
                  border: "1px solid var(--slate-200)",
                  borderRadius: "16px",
                  padding: "1.5rem",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.04)",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-3px)";
                  e.currentTarget.style.borderColor = "var(--gold-400)";
                  e.currentTarget.style.boxShadow = "0 10px 25px rgba(212, 175, 55, 0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.borderColor = "var(--slate-200)";
                  e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.04)";
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "0.75rem", marginBottom: "0.75rem" }}>
                    <div>
                      <span style={{
                        fontSize: "0.6875rem",
                        fontWeight: 800,
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                        color: "var(--navy-700)",
                        background: "var(--navy-50)",
                        padding: "0.2rem 0.5rem",
                        borderRadius: "6px",
                        display: "inline-block",
                        marginBottom: "0.4rem",
                      }}>
                        {item.category}
                      </span>
                      <h3 style={{ fontSize: "1.15rem", fontWeight: 800, color: "var(--navy-950)", margin: 0, lineHeight: 1.25 }}>
                        {item.position}
                      </h3>
                    </div>

                    {/* Fee Pill */}
                    <div style={{
                      background: "linear-gradient(135deg, #fdf8e6 0%, #fef3c7 100%)",
                      border: "1.5px solid #d4af37",
                      padding: "0.45rem 0.85rem",
                      borderRadius: "10px",
                      textAlign: "right",
                      flexShrink: 0,
                    }}>
                      <div style={{ fontSize: "1.2rem", fontWeight: 900, color: "#855800", lineHeight: 1.1 }}>
                        {item.fee}
                      </div>
                      <span style={{ fontSize: "0.625rem", color: "#855800", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.04em", display: "block" }}>
                        per candidate
                      </span>
                    </div>
                  </div>

                  <p style={{ color: "var(--slate-600)", fontSize: "0.84375rem", lineHeight: 1.5, margin: "0 0 1.25rem 0" }}>
                    {item.description}
                  </p>
                </div>

                <div style={{
                  paddingTop: "0.85rem",
                  borderTop: "1px solid var(--slate-100)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}>
                  <span style={{ fontSize: "0.75rem", color: "#16a34a", fontWeight: 700, display: "flex", alignItems: "center", gap: "0.3rem" }}>
                    <Icon name="checkCircle" size={13} color="#16a34a" /> 60-Day Guarantee
                  </span>
                  
                  <button
                    onClick={() => handleSelectRoleForEnquiry(item.position)}
                    style={{
                      background: "none",
                      border: "none",
                      color: "var(--navy-800)",
                      fontWeight: 700,
                      fontSize: "0.8125rem",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.3rem",
                      padding: "0.25rem 0",
                    }}
                  >
                    <span>Request Role</span>
                    <Icon name="arrowRight" size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Staffing Investment Estimator Widget */}
          <div style={{
            background: "linear-gradient(135deg, #060d19 0%, #0f2038 100%)",
            color: "#ffffff",
            borderRadius: "20px",
            padding: "2.5rem",
            boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "2.5rem",
            alignItems: "center",
          }}>
            <div>
              <div style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                background: "rgba(207, 168, 78, 0.15)",
                color: "var(--gold-400)",
                border: "1px solid rgba(207, 168, 78, 0.4)",
                padding: "0.25rem 0.75rem",
                borderRadius: "20px",
                fontSize: "0.75rem",
                fontWeight: 800,
                textTransform: "uppercase",
                marginBottom: "0.75rem",
              }}>
                <Icon name="cpu" size={14} /> Interactive Estimator
              </div>
              <h3 style={{ fontSize: "1.75rem", fontWeight: 800, color: "#ffffff", margin: "0 0 0.75rem 0" }}>
                Staffing Investment Estimator
              </h3>
              <p style={{ color: "var(--slate-300)", fontSize: "0.9375rem", lineHeight: 1.6, margin: "0 0 1.5rem 0" }}>
                Select a target discipline and headcount to calculate your recruitment investment. All placement fees are payable only upon successful hire confirmation.
              </p>

              <div className="form-row-responsive" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div>
                  <label style={{ fontSize: "0.75rem", color: "var(--slate-400)", textTransform: "uppercase", fontWeight: 700, display: "block", marginBottom: "0.35rem" }}>
                    Select Position
                  </label>
                  <select
                    value={calcPosition}
                    onChange={(e) => setCalcPosition(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "0.65rem",
                      borderRadius: "8px",
                      background: "rgba(255, 255, 255, 0.1)",
                      border: "1px solid rgba(255, 255, 255, 0.2)",
                      color: "#ffffff",
                      fontSize: "0.875rem",
                    }}
                  >
                    {EMPLOYER_FEE_SCHEDULE.map((s) => (
                      <option key={s.position} value={s.position} style={{ background: "#0a1628", color: "#ffffff" }}>
                        {s.position} ({s.fee})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: "0.75rem", color: "var(--slate-400)", textTransform: "uppercase", fontWeight: 700, display: "block", marginBottom: "0.35rem" }}>
                    Headcount Required
                  </label>
                  <select
                    value={calcCount}
                    onChange={(e) => setCalcCount(Number(e.target.value))}
                    style={{
                      width: "100%",
                      padding: "0.65rem",
                      borderRadius: "8px",
                      background: "rgba(255, 255, 255, 0.1)",
                      border: "1px solid rgba(255, 255, 255, 0.2)",
                      color: "#ffffff",
                      fontSize: "0.875rem",
                    }}
                  >
                    {[1, 2, 3, 4, 5, 8, 10, 15, 20].map((num) => (
                      <option key={num} value={num} style={{ background: "#0a1628", color: "#ffffff" }}>
                        {num} Candidate{num > 1 ? "s" : ""}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Estimator Result Box */}
            <div style={{
              background: "rgba(255, 255, 255, 0.05)",
              border: "2px solid rgba(207, 168, 78, 0.4)",
              borderRadius: "16px",
              padding: "2rem",
              textAlign: "center",
            }}>
              <span style={{ fontSize: "0.75rem", color: "var(--gold-400)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em" }}>
                Estimated Placement Fee
              </span>
              <div style={{ fontSize: "2.75rem", fontWeight: 900, color: "var(--gold-400)", lineHeight: 1.1, margin: "0.5rem 0" }}>
                {(() => {
                  const item = EMPLOYER_FEE_SCHEDULE.find((s) => s.position === calcPosition);
                  if (!item) return "£0";
                  if (item.fee.includes("%")) return item.fee;
                  const num = parseInt(item.fee.replace(/[^0-9]/g, ""), 10);
                  return isNaN(num) ? item.fee : `£${(num * calcCount).toLocaleString()} GBP`;
                })()}
              </div>
              <div style={{ fontSize: "0.8125rem", color: "#cbd5e1", marginBottom: "1.25rem" }}>
                For {calcCount} × {calcPosition}
              </div>

              <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
                <button
                  type="button"
                  onClick={() => handleSelectRoleForEnquiry(calcPosition)}
                  className="btn btn-gold btn-sm"
                  style={{ padding: "0.6rem 1.25rem", fontSize: "0.8125rem" }}
                >
                  <Icon name="mail" size={14} /> Request Placement Shortlist
                </button>
                <a
                  href={COMPANY_INFO.whatsappLink || `https://wa.me/${COMPANY_INFO.whatsapp.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-white btn-sm"
                  style={{ padding: "0.6rem 1.25rem", fontSize: "0.8125rem" }}
                >
                  <Icon name="messageSquare" size={14} /> WhatsApp Advisory
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* =====================================================================
          INDUSTRIES WE SERVE
          ===================================================================== */}
      <section className="section section-dark" style={{ background: "linear-gradient(135deg, #060d19 0%, #0f2038 100%)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span className="eyebrow eyebrow-dark"><Icon name="briefcase" size={15} /> Sectors We Cover</span>
            <h2 className="section-title" style={{ color: "#ffffff" }}>Industries & Professions We Staff</h2>
            <p className="section-subtitle" style={{ color: "var(--slate-400)" }}>
              From NHS Trusts to tech start-ups, engineering firms to educational institutions — OARL places professionals across all major sectors.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1rem" }}>
            {INDUSTRIES.map((ind, i) => (
              <div
                key={i}
                onClick={() => setActiveIndustry(i)}
                style={{
                  padding: "1.5rem",
                  background: activeIndustry === i ? "rgba(207,168,78,0.12)" : "rgba(255,255,255,0.04)",
                  border: "1px solid " + (activeIndustry === i ? "rgba(207,168,78,0.5)" : "rgba(255,255,255,0.08)"),
                  borderRadius: "12px",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.65rem" }}>
                  <div style={{
                    width: "38px", height: "38px", borderRadius: "8px",
                    background: activeIndustry === i ? "rgba(207,168,78,0.2)" : "rgba(255,255,255,0.06)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    <Icon name={ind.icon} size={18} color={activeIndustry === i ? "var(--gold-400)" : "var(--slate-400)"} />
                  </div>
                  <h4 style={{ fontSize: "0.9375rem", fontWeight: 700, color: activeIndustry === i ? "var(--gold-400)" : "#ffffff", margin: 0 }}>
                    {ind.name}
                  </h4>
                </div>
                <p style={{ fontSize: "0.8125rem", color: "var(--slate-400)", margin: 0, lineHeight: 1.5 }}>{ind.roles}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          WHY CHOOSE OARL (VALUE PROPS)
          ===================================================================== */}
      <section className="section" style={{ background: "#ffffff" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span className="eyebrow"><Icon name="star" size={15} /> Why OARL</span>
            <h2 className="section-title">Why Leading Employers Choose OARL</h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
            {[
              {
                icon: "shieldCheck",
                title: "Rigorous 12-Stage Verification",
                desc: "Every candidate completes credential checking, technical assessment, pre-interview screening, and CV enhancement before you ever see their profile.",
              },
              {
                icon: "globe",
                title: "Visa & CoS Sponsorship Support",
                desc: "We manage the entire Certificate of Sponsorship process, right-to-work checks, and Immigration compliance — you focus on onboarding, not paperwork.",
              },
              {
                icon: "creditCard",
                title: "Transparent £500 Flat Fee",
                desc: "No hidden costs, no monthly subscriptions, no commission percentages. A simple £500 per successfully placed candidate. Pay only when you hire.",
              },
              {
                icon: "award",
                title: "60-Day Placement Guarantee",
                desc: "If a candidate leaves within 60 days of starting employment through no fault of their own, we will re-place at no additional cost.",
              },
              {
                icon: "users",
                title: "Dedicated Account Manager",
                desc: "Every employer gets a dedicated OARL recruitment manager — Pastor Olorunayo Oke's team ensures your staffing needs are met with personal attention.",
              },
              {
                icon: "clock",
                title: "Fast Deployment — 8–14 Weeks",
                desc: "From confirming your hire to your new employee's first day, our streamlined pipeline achieves industry-leading deployment times of just 8–14 weeks.",
              },
            ].map((item, i) => (
              <div key={i} className="card" style={{ padding: "1.75rem" }}>
                <div style={{
                  width: "46px", height: "46px", borderRadius: "10px",
                  background: "var(--navy-50)", color: "var(--navy-800)",
                  display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1rem",
                }}>
                  <Icon name={item.icon} size={22} />
                </div>
                <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.5rem", color: "var(--navy-950)" }}>{item.title}</h3>
                <p style={{ color: "var(--slate-600)", fontSize: "0.9rem", lineHeight: 1.65, margin: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          EMPLOYER ENQUIRY FORM
          ===================================================================== */}
      <section className="section" style={{ background: "var(--slate-50)" }} id="employer-enquiry">
        <div className="container container-narrow">
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <span className="eyebrow"><Icon name="mail" size={15} /> Get in Touch</span>
            <h2 className="section-title">Submit a Staffing Enquiry</h2>
            <p className="section-subtitle">
              Tell us your requirements and an OARL account manager will respond within 24 hours with tailored candidate recommendations.
            </p>
          </div>

          <div className="card" style={{ padding: "2.5rem" }}>
            {submitted ? (
              <div style={{ textAlign: "center", padding: "2.5rem 1rem" }}>
                <Icon name="checkCircle" size={52} color="var(--emerald-600)" style={{ margin: "0 auto 1.25rem auto" }} />
                <h3 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: "0.5rem", color: "var(--navy-950)" }}>
                  Enquiry Submitted Successfully!
                </h3>
                <p style={{ color: "var(--slate-600)", fontSize: "0.9375rem", maxWidth: "420px", margin: "0 auto 1.5rem auto" }}>
                  Our team will review your requirements and contact <strong>{formData.email}</strong> within 24 business hours with shortlisted candidate profiles.
                </p>
                <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
                  <Link to="/employer/register" className="btn btn-gold">
                    Create Employer Account
                  </Link>
                  <a href={COMPANY_INFO.whatsappLink || `https://wa.me/${COMPANY_INFO.whatsapp.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark">
                    <Icon name="messageSquare" size={16} /> WhatsApp Us
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                <div className="form-row-responsive" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Company / Organisation Name *</label>
                    <input
                      type="text" required placeholder="e.g. St. Bartholomew's NHS Trust"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="form-control"
                    />
                  </div>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Contact Person *</label>
                    <input
                      type="text" required placeholder="Full name & job title"
                      value={formData.contactPerson}
                      onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                      className="form-control"
                    />
                  </div>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Corporate Email Address *</label>
                    <input
                      type="email" required placeholder="recruitment@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="form-control"
                    />
                  </div>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Phone / WhatsApp Number</label>
                    <input
                      type="tel" placeholder="+44 ..."
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="form-control"
                    />
                  </div>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Country of Operation *</label>
                    <select
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      className="form-control form-select"
                    >
                      {["United Kingdom", "Ireland", "Canada", "Australia", "Germany", "United States", "UAE", "Other"].map(c => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Industry / Sector *</label>
                    <select
                      value={formData.industry}
                      onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                      className="form-control form-select"
                    >
                      {INDUSTRIES.map(ind => <option key={ind.name}>{ind.name}</option>)}
                    </select>
                  </div>
                </div>

                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">How Many Staff Do You Require?</label>
                  <select
                    value={formData.vacanciesCount}
                    onChange={(e) => setFormData({ ...formData, vacanciesCount: e.target.value })}
                    className="form-control form-select"
                  >
                    {["1 - 5", "6 - 10", "11 - 20", "21 - 50", "50+"].map(v => <option key={v}>{v}</option>)}
                  </select>
                </div>

                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Job Roles Required & Additional Notes</label>
                  <textarea
                    rows="4"
                    placeholder="Describe the roles, required qualifications, start dates, visa sponsorship availability, and any specific requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="form-control"
                  />
                </div>

                {/* Pricing Notice */}
                <div style={{
                  background: "var(--navy-50)", border: "1px solid var(--navy-200)",
                  borderRadius: "8px", padding: "1rem 1.25rem",
                  display: "flex", alignItems: "flex-start", gap: "0.75rem",
                }}>
                  <Icon name="info" size={18} color="var(--navy-700)" style={{ flexShrink: 0, marginTop: "1px" }} />
                  <p style={{ fontSize: "0.84375rem", color: "var(--navy-800)", margin: 0, lineHeight: 1.55 }}>
                    <strong>Transparent Placement Tariff:</strong> Placement fees are billed as per our official Professional Recruitment Fee Schedule (e.g. £2,500 for Healthcare Assistants, £4,000 for Registered Nurses, £5,000–£7,500 for Medical Doctors) payable only upon confirmed hire and visa processing readiness. Zero candidate browsing or search fees. Includes 12-stage candidate verification and our 60-day placement replacement guarantee.
                  </p>
                </div>

                <button type="submit" className="btn btn-gold w-full" style={{ fontSize: "1.0625rem", padding: "0.9rem" }}>
                  <Icon name="send" size={18} /> Submit Staffing Enquiry
                </button>

                <p style={{ fontSize: "0.8125rem", color: "var(--slate-500)", textAlign: "center", margin: 0 }}>
                  Questions? Call us on <a href={`tel:${COMPANY_INFO.phone.replace(/[^0-9+]/g, "")}`} style={{ color: "var(--navy-700)", fontWeight: 600 }}>{COMPANY_INFO.phone}</a> or WhatsApp <a href={COMPANY_INFO.whatsappLink || `https://wa.me/${COMPANY_INFO.whatsapp.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener noreferrer" style={{ color: "var(--emerald-700)", fontWeight: 600 }}>{COMPANY_INFO.whatsapp}</a>
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* =====================================================================
          FINAL CTA
          ===================================================================== */}
      <section style={{
        background: "linear-gradient(135deg, #060d19 0%, #0f2038 100%)",
        color: "#ffffff", padding: "4rem 0", textAlign: "center",
      }}>
        <div className="container" style={{ maxWidth: "680px" }}>
          <Icon name="award" size={40} color="var(--gold-400)" style={{ margin: "0 auto 1.25rem auto" }} />
          <h2 style={{ fontSize: "2.25rem", fontWeight: 900, color: "#ffffff", marginBottom: "1rem" }}>
            Ready to Fill Your Vacancies?
          </h2>
          <p style={{ fontSize: "1.0625rem", color: "var(--slate-300)", lineHeight: 1.7, marginBottom: "2rem" }}>
            Register your employer account today — it's free to browse pre-screened talent, and you only pay the scheduled placement fee when you hire. Your first shortlist of vetted candidates is prepared within 48 hours.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link to="/employer/register" className="btn btn-gold" style={{ fontSize: "1.0625rem", padding: "0.9rem 2.5rem" }}>
              Create Free Employer Account
            </Link>
            <Link to="/employer/login" className="btn btn-outline-white" style={{ fontSize: "1.0625rem", padding: "0.9rem 2rem" }}>
              Sign In to Dashboard
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
