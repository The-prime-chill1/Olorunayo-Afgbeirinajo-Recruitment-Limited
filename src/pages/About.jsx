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
        title="About Olorunayo Afigbeirinajo Recruitment Limited"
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
          SECTION 2: FOUNDER & CEO MESSAGE (OFFICIAL BROCHURE PROFILE)
          ============================================================ */}
      <section className="section section-dark" style={{
        padding: "5rem 0",
        background: "linear-gradient(180deg, #06111f 0%, #030810 100%)",
        borderBottom: "1px solid rgba(212, 175, 55, 0.2)",
        position: "relative",
      }}>
        <div className="container">
          
          {/* Header Title */}
          <div style={{ textAlign: "center", maxWidth: "780px", margin: "0 auto 3.5rem auto" }}>
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              background: "linear-gradient(135deg, rgba(212, 175, 55, 0.15) 0%, rgba(5, 75, 58, 0.2) 100%)",
              border: "1px solid rgba(212, 175, 55, 0.4)",
              padding: "0.4rem 1.25rem",
              borderRadius: "9999px",
              marginBottom: "1rem",
            }}>
              <Icon name="award" size={16} color="#F3C644" />
              <span style={{ fontSize: "0.8125rem", fontWeight: 800, color: "#F3C644", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                Executive Address • Global Opportunities
              </span>
            </div>

            <h2 style={{
              fontSize: "clamp(2.2rem, 4vw, 3rem)",
              fontWeight: 900,
              color: "#ffffff",
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
              margin: 0,
            }}>
              FOUNDER &amp; CEO <span style={{ color: "var(--gold-400, #cfa84e)" }}>MESSAGE</span>
            </h2>
            <p style={{ color: "#94a3b8", fontSize: "1rem", marginTop: "0.75rem" }}>
              A welcome message from <strong>Pastor Olorunayo Oke</strong>, Founder &amp; Chief Executive Officer
            </p>
          </div>

          <div className="about-ceo-layout">

            {/* Left Column: Full Verbatim Message & Signature */}
            <div className="about-ceo-card">
              {/* Decorative Gold Quotation Mark */}
              <div style={{
                position: "absolute",
                top: "20px",
                right: "30px",
                fontSize: "5rem",
                lineHeight: 1,
                fontFamily: "Georgia, serif",
                color: "rgba(212, 175, 55, 0.12)",
                pointerEvents: "none",
              }}>
                “
              </div>

              <div style={{
                fontSize: "1.2rem",
                fontWeight: 800,
                color: "#F3C644",
                marginBottom: "1rem",
                letterSpacing: "-0.01em",
              }}>
                Welcome to Olorunayo Afigbeirinajo Recruitment Limited.
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem", color: "#e2e8f0", fontSize: "0.9375rem", lineHeight: 1.75 }}>
                <p style={{ margin: 0, fontWeight: 500 }}>
                  I am <strong>Pastor Olorunayo Oke</strong>, the Founder and Chief Executive Officer of Olorunayo Afigbeirinajo Recruitment Limited. I am honoured to welcome you to our company profile.
                </p>

                <p style={{
                  margin: 0,
                  background: "rgba(212, 175, 55, 0.08)",
                  borderLeft: "3px solid #D4AF37",
                  padding: "0.85rem 1.15rem",
                  borderRadius: "0 10px 10px 0",
                  fontStyle: "italic",
                  color: "#ffffff",
                }}>
                  "Our vision is simple yet powerful — to connect people with life-changing opportunities and to build brighter futures through ethical, transparent, and professional recruitment services. We believe that every individual has a God-given purpose, and when the right opportunity meets the right person, lives, families, and communities are transformed."
                </p>

                <p style={{ margin: 0 }}>
                  At Olorunayo Afigbeirinajo Recruitment Limited, we are committed to providing international recruitment solutions that are compassionate, reliable, and people-centred. We work with reputable employers worldwide in healthcare, construction, hospitality, engineering, and other key industries to create meaningful employment opportunities for skilled and dedicated professionals.
                </p>

                <p style={{ margin: 0 }}>
                  Our approach goes beyond recruitment — we provide end-to-end support, from candidate sourcing, training, documentation, and visa assistance to relocation support. We are passionate about professional development, and we take pride in seeing our candidates flourish in their new environments, contributing positively to global economies.
                </p>

                <p style={{ margin: 0 }}>
                  Integrity, excellence, transparency, and compassion are the core values that guide our work. We are not just a recruitment agency; we are a bridge of opportunities, a pathway to global careers, and a partner in your success journey.
                </p>

                <p style={{ margin: 0, fontWeight: 600, color: "#F3C644" }}>
                  Thank you for trusting Olorunayo Afigbeirinajo Recruitment Limited. Together, we will continue to create opportunities, transform lives, and build a brighter tomorrow.
                </p>
              </div>

              {/* Founder Sign-off Block */}
              <div style={{
                marginTop: "2.25rem",
                paddingTop: "1.75rem",
                borderTop: "1px solid rgba(212, 175, 55, 0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "1.25rem",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  <img
                    src="/ceo-portrait.png"
                    alt="Pastor Olorunayo Oke"
                    onError={(e) => { e.currentTarget.src = ceoImg; }}
                    style={{
                      width: "68px",
                      height: "68px",
                      borderRadius: "50%",
                      objectFit: "cover",
                      objectPosition: "top",
                      border: "2px solid #D4AF37",
                      boxShadow: "0 6px 18px rgba(212, 175, 55, 0.35)",
                    }}
                  />
                  <div>
                    <h4 style={{ color: "#ffffff", fontSize: "1.15rem", fontWeight: 800, margin: 0 }}>
                      Pastor Olorunayo Oke
                    </h4>
                    <span style={{ color: "var(--gold-400)", fontSize: "0.8125rem", fontWeight: 700, display: "block" }}>
                      Founder &amp; Chief Executive Officer
                    </span>
                    <span style={{ color: "#94a3b8", fontSize: "0.75rem" }}>
                      Olorunayo Afigbeirinajo Recruitment Limited
                    </span>
                  </div>
                </div>

                <div style={{
                  fontFamily: "Georgia, 'Times New Roman', serif",
                  fontSize: "1.35rem",
                  fontStyle: "italic",
                  color: "#F3C644",
                  fontWeight: 700,
                  letterSpacing: "0.02em",
                }}>
                  Together, We Grow
                </div>
              </div>
            </div>

            {/* Right Column: 5 Strategic Brand Pillars & Official Brochure Card */}
            <div>
              {/* The 5 Pillars as shown on Flyer Ribbon */}
              <div style={{
                background: "linear-gradient(135deg, #002e23 0%, #00382B 60%, #034837 100%)",
                border: "2px solid #D4AF37",
                borderRadius: "24px",
                padding: "2rem",
                boxShadow: "0 15px 40px rgba(0,0,0,0.4)",
                marginBottom: "2rem",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.25rem" }}>
                  <Icon name="shieldCheck" size={20} color="#F3C644" />
                  <h3 style={{ color: "#ffffff", fontSize: "1.15rem", fontWeight: 800, margin: 0, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                    Our Strategic Brand Pillars
                  </h3>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                  {[
                    { title: "PEOPLE", subtitle: "Empowering Individuals", color: "#22c55e" },
                    { title: "OPPORTUNITIES", subtitle: "Creating Global Access", color: "#D4AF37" },
                    { title: "PARTNERSHIPS", subtitle: "Building Lasting Relationships", color: "#38bdf8" },
                    { title: "INTEGRITY", subtitle: "Doing What is Right", color: "#a855f7" },
                    { title: "INNOVATION", subtitle: "Solutions for a Better Tomorrow", color: "#f59e0b" },
                  ].map((p, idx) => (
                    <div
                      key={p.title}
                      style={{
                        background: "rgba(255, 255, 255, 0.05)",
                        border: "1px solid rgba(212, 175, 55, 0.25)",
                        borderRadius: "12px",
                        padding: "0.85rem 1.1rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "1rem",
                        transition: "all 0.2s ease",
                      }}
                    >
                      <div style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "8px",
                        background: `${p.color}25`,
                        color: p.color,
                        fontWeight: 900,
                        fontSize: "0.8rem",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        border: `1px solid ${p.color}50`,
                      }}>
                        0{idx + 1}
                      </div>
                      <div>
                        <strong style={{ color: "#ffffff", fontSize: "0.875rem", letterSpacing: "0.06em", display: "block" }}>
                          {p.title}
                        </strong>
                        <span style={{ color: "#cbd5e1", fontSize: "0.78125rem" }}>
                          {p.subtitle}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Official Brochure Card with Direct WhatsApp Contact */}
              <div style={{
                background: "linear-gradient(145deg, rgba(16, 42, 77, 0.9) 0%, rgba(6, 20, 38, 0.95) 100%)",
                border: "1px solid rgba(212, 175, 55, 0.35)",
                borderRadius: "20px",
                padding: "1.75rem",
                boxShadow: "0 15px 35px rgba(0,0,0,0.35)",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.25rem" }}>
                  <div style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "14px",
                    background: "rgba(34, 197, 94, 0.15)",
                    border: "1px solid rgba(34, 197, 94, 0.35)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#22c55e",
                    flexShrink: 0,
                  }}>
                    <Icon name="messageSquare" size={26} />
                  </div>
                  <div>
                    <span style={{ fontSize: "0.6875rem", color: "#34d399", fontWeight: 800, textTransform: "uppercase" }}>
                      ● Official WhatsApp Business Desk
                    </span>
                    <div style={{ color: "#ffffff", fontWeight: 800, fontSize: "1.05rem" }}>
                      {COMPANY_INFO.ukPhoneLabel || COMPANY_INFO.ukPhone}
                    </div>
                    <div style={{ color: "#94a3b8", fontSize: "0.75rem" }}>
                      Nigeria: {COMPANY_INFO.nigeriaPhones ? COMPANY_INFO.nigeriaPhones.join(" • ") : COMPANY_INFO.nigeriaPhone}
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                  <a
                    href={COMPANY_INFO.whatsappLink || `https://wa.me/${COMPANY_INFO.whatsapp.replace(/[^0-9]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gold"
                    style={{ flex: 1, minWidth: "150px", justifyContent: "center", fontSize: "0.8125rem", padding: "0.65rem 1rem" }}
                  >
                    <Icon name="messageSquare" size={15} />
                    <span>WhatsApp Leadership</span>
                  </a>

                  <a
                    href="/official-brochure.png"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-white"
                    style={{ flex: 1, minWidth: "150px", justifyContent: "center", fontSize: "0.8125rem", padding: "0.65rem 1rem" }}
                  >
                    <Icon name="fileText" size={15} />
                    <span>View Brochure</span>
                  </a>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 2B: OFFICIAL CORPORATE BROCHURE DISPLAY
          ============================================================ */}
      <section style={{
        background: "#081320",
        padding: "4rem 0",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
      }}>
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto 2.5rem auto" }}>
            <span className="eyebrow"><Icon name="award" size={15} /> Verified Corporate Documentation</span>
            <h2 style={{ fontSize: "2rem", fontWeight: 800, color: "#ffffff", margin: "0.5rem 0 0.5rem 0" }}>
              Official Corporate Profile &amp; Prospectus Spread
            </h2>
            <p style={{ color: "#94a3b8", fontSize: "0.9375rem", margin: 0 }}>
              Connecting Talent with Global Opportunities • PEOPLE | OPPORTUNITIES | GLOBAL IMPACT
            </p>
          </div>

          <div style={{
            maxWidth: "960px",
            margin: "0 auto",
            background: "#040a14",
            border: "2px solid rgba(212, 175, 55, 0.4)",
            borderRadius: "20px",
            overflow: "hidden",
            boxShadow: "0 25px 60px rgba(0, 0, 0, 0.6)",
          }}>
            <img
              src="/official-brochure.png"
              alt="Official Two-Page Corporate Profile Spread — Olorunayo Afigbeirinajo Recruitment Limited"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
            <div style={{
              background: "rgba(15, 31, 56, 0.95)",
              padding: "1.25rem 2rem",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "1rem",
              borderTop: "1px solid rgba(212, 175, 55, 0.25)",
            }}>
              <div>
                <strong style={{ color: "#ffffff", fontSize: "0.9375rem", display: "block" }}>
                  Olorunayo Afigbeirinajo Recruitment Limited
                </strong>
                <span style={{ color: "#F3C644", fontSize: "0.8125rem", fontStyle: "italic" }}>
                  "Together, We Go Further." • "Together, We Grow"
                </span>
              </div>
              <div style={{ display: "flex", gap: "0.75rem" }}>
                <a
                  href="/official-brochure.png"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold"
                  style={{ fontSize: "0.8125rem", padding: "0.5rem 1.25rem" }}
                >
                  <Icon name="externalLink" size={14} />
                  <span>Open Full Spread</span>
                </a>
                <a
                  href={COMPANY_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-white"
                  style={{ fontSize: "0.8125rem", padding: "0.5rem 1.25rem" }}
                >
                  <Icon name="messageSquare" size={14} />
                  <span>Chat on WhatsApp</span>
                </a>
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

