import React from "react";
import { Link } from "react-router-dom";
import { COMPANY_INFO, CORE_VALUES } from "../data";
import { Icon } from "../components/Icons";
import PageHero from "../components/PageHero";
import ceoImg from "../assets/ceo.jpeg";
import logoImg from "../assets/logo.jpeg";

const STATS_DATA = [
  { val: "28+", label: "Professional Disciplines", icon: "grid" },
  { val: "12-Stage", label: "Candidate Verification", icon: "shieldCheck" },
  { val: "£300", label: "Structured Consultation Fee", icon: "fileText" },
  { val: "100%", label: "Ethical Compliance Focus", icon: "award" },
];

const PILLARS_DATA = [
  {
    icon: "shieldCheck",
    title: "Principled Transparency",
    body: "We operate with absolute honesty and statutory disclosure. We never make misleading employment or visa promises; all milestones and evaluation criteria are documented in writing.",
  },
  {
    icon: "briefcase",
    title: "Global Employer Alignment",
    body: "We partner directly with reputable international employers across healthcare, engineering, technology, finance, and specialized trades in the UK, Europe, and North America.",
  },
  {
    icon: "award",
    title: "Rigorous Candidate Preparation",
    body: "Our 12-stage recruitment process covers international CV enhancement, technical competency assessment, and pre-interview coaching to ensure candidates meet international standards.",
  },
  {
    icon: "globe",
    title: "Regulated Immigration Advisory",
    body: "We focus on candidate enhancement and employer submission, while all visa and legal matters are coordinated with regulated immigration specialists and sovereign authorities.",
  },
];

export default function About() {
  return (
    <div className="about-page">
      <PageHero
        eyebrow={<><Icon name="shieldCheck" size={15} /> Corporate Profile & Governance</>}
        title="About Olorunayo Afgbeirinajo Recruitment Limited"
        description="Connecting qualified African and global professionals with verified international employers through ethical recruitment, innovation, and unwavering excellence under the leadership of Pastor Olorunayo Oke."
      />

      {/* ============================================================
          SECTION 1: KEY STATS / METRICS BAR
          ============================================================ */}
      <section style={{
        background: "#081426",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
        padding: "2rem 0",
      }}>
        <div className="container">
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1.5rem",
          }}>
            {STATS_DATA.map((st) => (
              <div
                key={st.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  padding: "0.85rem 1.25rem",
                  background: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(255, 255, 255, 0.06)",
                  borderRadius: "12px",
                }}
              >
                <div style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "10px",
                  background: "rgba(34, 197, 94, 0.12)",
                  color: "#22c55e",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}>
                  <Icon name={st.icon} size={20} />
                </div>
                <div>
                  <div style={{ color: "#ffffff", fontSize: "1.35rem", fontWeight: 800, lineHeight: 1.1 }}>
                    {st.val}
                  </div>
                  <div style={{ color: "#94a3b8", fontSize: "0.75rem", fontWeight: 600, marginTop: "0.15rem" }}>
                    {st.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 2: FOUNDER & EXECUTIVE LEADERSHIP
          ============================================================ */}
      <section className="section section-dark" style={{ padding: "5rem 0" }}>
        <div className="container">
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
            gap: "4rem",
            alignItems: "center",
          }}>
            {/* Left: Founder Narrative */}
            <div>
              <span className="eyebrow"><Icon name="user" size={15} /> Executive Leadership</span>
              <h2 style={{ fontSize: "clamp(2rem, 3.5vw, 2.6rem)", fontWeight: 800, color: "#ffffff", lineHeight: 1.2, margin: "0.5rem 0 1.25rem 0" }}>
                Meet Our Founder & CEO, <br />
                <span style={{ color: "var(--gold-400, #cfa84e)" }}>{COMPANY_INFO.founder.name}</span>
              </h2>

              <div style={{
                background: "linear-gradient(135deg, rgba(16, 42, 77, 0.6) 0%, rgba(6, 28, 48, 0.8) 100%)",
                borderLeft: "4px solid var(--gold-400, #cfa84e)",
                padding: "1.25rem 1.5rem",
                borderRadius: "0 12px 12px 0",
                marginBottom: "1.5rem",
              }}>
                <p style={{ color: "#f1f5f9", fontSize: "1rem", fontStyle: "italic", lineHeight: 1.7, margin: 0 }}>
                  "{COMPANY_INFO.founder.bio}"
                </p>
              </div>

              <p style={{ color: "#cbd5e1", lineHeight: 1.7, fontSize: "0.9375rem", marginBottom: "1.25rem" }}>
                {COMPANY_INFO.positioning}. Under Pastor Olorunayo Oke's leadership, the firm was founded to provide competent African professionals with an authentic, structured, and ethical pathway to global career development.
              </p>

              <p style={{ color: "#94a3b8", lineHeight: 1.6, fontSize: "0.875rem", marginBottom: "2rem" }}>
                We operate from our corporate headquarters at <strong>Lafiaji Community, Orchid Hotel Road, 2nd Toll Gate, Lekki-Ajah, Lagos, Nigeria</strong> with global liaisons to connect directly with premier international employers.
              </p>

              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <Link to="/contact" className="btn btn-gold">
                  <Icon name="mail" size={16} />
                  <span>Contact Leadership</span>
                </Link>
                <Link to="/candidate/register" className="btn btn-outline-white">
                  <Icon name="userPlus" size={16} />
                  <span>Start Application</span>
                </Link>
              </div>
            </div>

            {/* Right: Executive Card */}
            <div>
              <div style={{
                background: "linear-gradient(145deg, rgba(15, 31, 56, 0.9) 0%, rgba(6, 18, 36, 0.95) 100%)",
                border: "1px solid rgba(207, 168, 78, 0.35)",
                borderRadius: "20px",
                padding: "2.25rem 2rem",
                boxShadow: "0 20px 50px rgba(0,0,0,0.5), inset 0 1px 1px rgba(255,255,255,0.15)",
                textAlign: "center",
              }}>
                {/* Images */}
                <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "1.25rem", marginBottom: "1.5rem" }}>
                  <img
                    src={ceoImg}
                    alt={COMPANY_INFO.founder.name}
                    style={{
                      width: "110px",
                      height: "110px",
                      borderRadius: "50%",
                      objectFit: "cover",
                      border: "3px solid var(--gold-400, #cfa84e)",
                      boxShadow: "0 8px 25px rgba(207, 168, 78, 0.35)",
                    }}
                  />
                  <img
                    src={logoImg}
                    alt="Company Crest Logo"
                    style={{
                      width: "90px",
                      height: "90px",
                      borderRadius: "14px",
                      objectFit: "contain",
                      background: "#ffffff",
                      padding: "4px",
                      boxShadow: "0 8px 20px rgba(0, 0, 0, 0.3)",
                    }}
                  />
                </div>

                <span className="badge badge-gold" style={{ marginBottom: "0.4rem" }}>
                  Founder & Chief Executive Officer
                </span>
                <h3 style={{ color: "#ffffff", fontSize: "1.45rem", fontWeight: 800, margin: "0.25rem 0 0.15rem 0" }}>
                  {COMPANY_INFO.founder.name}
                </h3>
                <span style={{ color: "#94a3b8", fontSize: "0.8125rem", display: "block", marginBottom: "1.5rem" }}>
                  Olorunayo Afgbeirinajo Recruitment Limited
                </span>

                {/* Mission & Vision cards */}
                <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem", textAlign: "left" }}>
                  <div style={{
                    background: "rgba(6, 13, 25, 0.7)",
                    borderRadius: "10px",
                    padding: "1rem",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}>
                    <span style={{ fontSize: "0.6875rem", color: "var(--gold-400)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: "0.3rem" }}>
                      Our Vision
                    </span>
                    <p style={{ color: "#e2e8f0", fontSize: "0.84375rem", lineHeight: 1.5, margin: 0 }}>
                      {COMPANY_INFO.vision}
                    </p>
                  </div>

                  <div style={{
                    background: "rgba(6, 13, 25, 0.7)",
                    borderRadius: "10px",
                    padding: "1rem",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}>
                    <span style={{ fontSize: "0.6875rem", color: "#34d399", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: "0.3rem" }}>
                      Our Mission
                    </span>
                    <p style={{ color: "#e2e8f0", fontSize: "0.84375rem", lineHeight: 1.5, margin: 0 }}>
                      {COMPANY_INFO.mission}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 3: FOUR PILLARS OF OUR RECRUITMENT METHODOLOGY
          ============================================================ */}
      <section className="section section-light" style={{ padding: "5rem 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto 3.5rem auto" }}>
            <span className="eyebrow eyebrow-dark"><Icon name="grid" size={15} /> Methodology & Standards</span>
            <h2 style={{ fontSize: "2.25rem", fontWeight: 800, color: "var(--navy-950)", margin: "0.5rem 0 1rem 0" }}>
              How We Protect Candidates & Empower Employers
            </h2>
            <p style={{ color: "var(--slate-600)", fontSize: "1rem", lineHeight: 1.6, margin: 0 }}>
              Our methodology eliminates the uncertainty of international recruitment through systematic vetting, continuous preparation, and verified partnerships.
            </p>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1.75rem",
          }}>
            {PILLARS_DATA.map((p, idx) => (
              <div
                key={p.title}
                className="card"
                style={{
                  padding: "2rem 1.75rem",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  borderRadius: "14px",
                }}
              >
                <div>
                  <div style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "10px",
                    background: "#f0fdf4",
                    color: "#15803d",
                    border: "1px solid #dcfce7",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "1.25rem",
                  }}>
                    <Icon name={p.icon} size={22} />
                  </div>
                  <h3 style={{ fontSize: "1.15rem", fontWeight: 700, color: "var(--navy-950)", marginBottom: "0.75rem" }}>
                    {p.title}
                  </h3>
                  <p style={{ color: "var(--slate-600)", fontSize: "0.875rem", lineHeight: 1.6, margin: 0 }}>
                    {p.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 4: CORE VALUES
          ============================================================ */}
      <section className="section section-dark" style={{ padding: "5rem 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 3rem auto" }}>
            <span className="eyebrow"><Icon name="award" size={15} /> Institutional Principles</span>
            <h2 className="section-title" style={{ color: "#ffffff", fontWeight: 800 }}>
              The 7 Core Values Guiding Our Practice
            </h2>
            <p className="section-desc mx-auto">
              Every staff member, recruitment advisor, and assessment specialist adheres to these foundational tenets.
            </p>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
            gap: "1.5rem",
          }}>
            {CORE_VALUES.map((v, idx) => (
              <div
                key={v.name}
                style={{
                  background: "rgba(15, 28, 52, 0.6)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  borderRadius: "12px",
                  padding: "1.5rem",
                  transition: "all 0.2s ease",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
                  <div style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "8px",
                    background: "rgba(207, 168, 78, 0.15)",
                    border: "1px solid rgba(207, 168, 78, 0.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--gold-400)",
                    fontFamily: "var(--font-mono, monospace)",
                    fontSize: "0.75rem",
                    fontWeight: 800,
                  }}>
                    {String(idx + 1).padStart(2, "0")}
                  </div>
                  <h3 style={{ color: "#ffffff", fontSize: "1.05rem", fontWeight: 700, margin: 0 }}>
                    {v.name}
                  </h3>
                </div>
                <p style={{ color: "#cbd5e1", fontSize: "0.8125rem", lineHeight: 1.55, margin: 0 }}>
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 5: STATUTORY DISCLOSURE & PLEDGE
          ============================================================ */}
      <section className="section section-dark" style={{ background: "#050b16", padding: "4rem 0 5rem 0" }}>
        <div className="container container-narrow">
          <div style={{
            background: "linear-gradient(135deg, rgba(16, 42, 77, 0.7) 0%, rgba(6, 20, 38, 0.9) 100%)",
            border: "1px solid rgba(207, 168, 78, 0.35)",
            borderRadius: "16px",
            padding: "2rem 2.5rem",
            boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
          }}>
            <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
              <div style={{
                width: "44px",
                height: "44px",
                borderRadius: "10px",
                background: "rgba(207, 168, 78, 0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--gold-400)",
                flexShrink: 0,
              }}>
                <Icon name="shieldCheck" size={24} />
              </div>
              <div>
                <h4 style={{ color: "var(--gold-400)", fontSize: "1rem", fontWeight: 700, margin: "0 0 0.5rem 0" }}>
                  Official Statutory & Non-Guarantee Statement
                </h4>
                <p style={{ color: "#cbd5e1", fontSize: "0.8125rem", lineHeight: 1.65, margin: 0 }}>
                  The £300 consultation and recruitment assessment fee covers structured services including credential evaluation, international CV enhancement, technical competency assessment, and employer submission preparation. Payment does <strong>not</strong> constitute a guarantee of employment, visa issuance, or relocation. Hiring decisions remain at the exclusive discretion of sponsoring employers, and visa outcomes are determined solely by government immigration authorities.
                </p>
              </div>
            </div>
          </div>

          <div style={{ textAlign: "center", marginTop: "3rem", display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
            <Link to="/candidate/register" className="btn btn-gold btn-lg">
              <span>Begin Candidate Registration</span>
              <Icon name="arrowRight" size={16} />
            </Link>
            <Link to="/jobs" className="btn btn-outline-white btn-lg">
              <span>Explore Active Vacancies</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

