import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../components/Icons";
import { COMPANY_INFO } from "../data";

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
    desc: "Create a free verified employer account in under 5 minutes. Provide your company details, staffing requirements, and target role specifications.",
    icon: "building",
  },
  {
    step: "02",
    title: "Browse Pre-Screened Talent",
    desc: "Access our exclusive pool of internationally verified professionals — each candidate has completed a 12-stage vetting process including CV enhancement, technical assessment, and pre-interview screening.",
    icon: "users",
  },
  {
    step: "03",
    title: "Select & Interview Candidates",
    desc: "Review full candidate profiles, qualifications, and assessment scores. Schedule direct hiring panel interviews through your employer dashboard — we coordinate everything.",
    icon: "video",
  },
  {
    step: "04",
    title: "Pay £500 Staffing Fee per Hire",
    desc: "Once you select a candidate to hire, a flat £500 GBP staffing and placement fee is due. This covers all administrative processing, CoS documentation support, and OARL placement guarantees.",
    icon: "creditCard",
    highlight: true,
  },
  {
    step: "05",
    title: "We Handle the Rest",
    desc: "OARL manages the complete deployment — Certificate of Sponsorship (CoS), visa support, relocation assistance, and immigration compliance. Your new team member arrives ready to work.",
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
    vacanciesCount: "1 - 5",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [activeIndustry, setActiveIndustry] = useState(0);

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
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "4rem", alignItems: "center" }}>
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

              <h1 style={{ fontSize: "3rem", fontWeight: 900, lineHeight: 1.15, color: "#ffffff", marginBottom: "1.25rem" }}>
                Hire Pre-Screened International Professionals for Your Organisation
              </h1>

              <p style={{ fontSize: "1.125rem", color: "var(--slate-300)", lineHeight: 1.7, marginBottom: "2rem", maxWidth: "540px" }}>
                Access deployment-ready talent from Nigeria and across Africa — fully credential-verified, CoS-ready, and skilled across 28+ disciplines. Simple flat fee of just <strong style={{ color: "var(--gold-400)" }}>£500 per hire</strong>.
              </p>

              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <Link to="/employer/register" className="btn btn-gold" style={{ fontSize: "1rem", padding: "0.85rem 2rem" }}>
                  <Icon name="building" size={18} /> Register as an Employer
                </Link>
                <a href="#how-it-works" className="btn btn-outline-white" style={{ fontSize: "1rem", padding: "0.85rem 2rem" }}>
                  How It Works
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
            }}>
              <div style={{ textAlign: "center", marginBottom: "2rem" }}>
                <div style={{ fontSize: "0.8125rem", color: "var(--gold-400)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.5rem" }}>
                  Employer Staffing Fee
                </div>
                <div style={{ fontSize: "4rem", fontWeight: 900, color: "var(--gold-400)", lineHeight: 1 }}>£500</div>
                <div style={{ fontSize: "1rem", color: "var(--slate-300)", marginTop: "0.25rem" }}>per successful placement</div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", marginBottom: "2rem" }}>
                {[
                  "No subscription fees or monthly retainers",
                  "Unlimited candidate browsing & shortlisting",
                  "Full 12-stage pre-screening included",
                  "CoS & Visa documentation support",
                  "Relocation coordination & flight assistance",
                  "60-day placement guarantee",
                  "Dedicated OARL employer account manager",
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.65rem", fontSize: "0.9rem", color: "#e2e8f0" }}>
                    <Icon name="checkCircle" size={17} color="var(--emerald-400)" style={{ flexShrink: 0, marginTop: "1px" }} />
                    {item}
                  </div>
                ))}
              </div>

              <Link to="/employer/register" className="btn btn-gold w-full" style={{ fontSize: "1rem", padding: "0.875rem" }}>
                Get Started — Register Free
              </Link>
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
              { value: "28+", label: "Disciplines Covered" },
              { value: "7", label: "Destination Countries" },
              { value: "£500", label: "Flat Fee per Hire" },
              { value: "60-Day", label: "Placement Guarantee" },
            ].map((stat, i) => (
              <div key={i} style={{ padding: "0.5rem 1rem", borderRight: i < 4 ? "1px solid rgba(255,255,255,0.08)" : "none" }}>
                <div style={{ fontSize: "1.75rem", fontWeight: 900, color: "var(--gold-400)" }}>{stat.value}</div>
                <div style={{ fontSize: "0.78125rem", color: "var(--slate-400)", textTransform: "uppercase", letterSpacing: "0.06em", marginTop: "0.15rem" }}>{stat.label}</div>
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
                  <a href={"https://wa.me/2349132168169"} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark">
                    <Icon name="messageSquare" size={16} /> WhatsApp Us
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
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

                {/* £500 Pricing Notice */}
                <div style={{
                  background: "var(--navy-50)", border: "1px solid var(--navy-200)",
                  borderRadius: "8px", padding: "1rem 1.25rem",
                  display: "flex", alignItems: "flex-start", gap: "0.75rem",
                }}>
                  <Icon name="info" size={18} color="var(--navy-700)" style={{ flexShrink: 0, marginTop: "1px" }} />
                  <p style={{ fontSize: "0.84375rem", color: "var(--navy-800)", margin: 0, lineHeight: 1.55 }}>
                    <strong>Employer Staffing Fee: £500 per successful placement.</strong> No upfront cost to enquire or browse candidates. The £500 placement fee is only due once you confirm your intention to hire a specific candidate. All visa, CoS, and relocation support is included.
                  </p>
                </div>

                <button type="submit" className="btn btn-gold w-full" style={{ fontSize: "1.0625rem", padding: "0.9rem" }}>
                  <Icon name="send" size={18} /> Submit Staffing Enquiry
                </button>

                <p style={{ fontSize: "0.8125rem", color: "var(--slate-500)", textAlign: "center", margin: 0 }}>
                  Questions? Call us on <a href={`tel:${COMPANY_INFO.phone}`} style={{ color: "var(--navy-700)", fontWeight: 600 }}>{COMPANY_INFO.phone}</a> or WhatsApp <a href={`https://wa.me/2349132168169`} target="_blank" rel="noopener noreferrer" style={{ color: "var(--emerald-700)", fontWeight: 600 }}>{COMPANY_INFO.whatsapp}</a>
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
            Register your employer account today — it's free to browse, and you only pay the £500 staffing fee when you hire. Your first shortlist of pre-screened candidates is ready within 48 hours.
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
