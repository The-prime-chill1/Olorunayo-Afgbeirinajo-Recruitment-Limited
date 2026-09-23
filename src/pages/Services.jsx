import React from "react";
import { Link, useParams } from "react-router-dom";
import { SERVICES, COMPANY_INFO, FLYER_KEY_SERVICES } from "../data";
import { Icon } from "../components/Icons";

export function ServicesHub() {
  return (
    <div>
      {/* Header */}
      <section style={{
        background: "linear-gradient(135deg, #002e23 0%, #00382B 50%, #0f2038 100%)",
        color: "#ffffff",
        padding: "4.5rem 0",
        borderBottom: "1px solid rgba(212, 175, 55, 0.2)",
      }}>
        <div className="container">
          <span className="eyebrow eyebrow-dark" style={{ color: "#F3C644" }}>
            <Icon name="briefcase" size={16} /> Global Recruitment Solutions
          </span>
          <h1 style={{ fontSize: "2.75rem", fontWeight: 800, color: "#ffffff", marginBottom: "1rem" }}>
            Our Recruitment &amp; Workforce Services
          </h1>
          <p style={{ fontSize: "1.125rem", color: "var(--slate-300)", maxWidth: "720px", lineHeight: 1.6, marginBottom: "2rem" }}>
            Connecting People • Creating Opportunities • Building Global Careers. Comprehensive candidate sourcing, CV enhancement, interview preparation, and overseas employment support.
          </p>

          {/* 7 Key Services Grid from Flyer */}
          <div style={{
            background: "rgba(10, 24, 46, 0.75)",
            border: "1px solid rgba(212, 175, 55, 0.35)",
            borderRadius: "20px",
            padding: "2rem",
            marginTop: "1.5rem",
          }}>
            <div style={{
              fontSize: "0.8125rem",
              fontWeight: 800,
              color: "#F3C644",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: "1rem",
              display: "flex",
              alignItems: "center",
              gap: "0.4rem",
            }}>
              <Icon name="checkCircle" size={16} /> 7 Core Operational Capabilities
            </div>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1rem",
            }}>
              {FLYER_KEY_SERVICES.map((srv) => (
                <div key={srv.name} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem" }}>
                  <Icon name="checkCircle" size={17} color="#F3C644" style={{ flexShrink: 0, marginTop: "0.15rem" }} />
                  <div>
                    <strong style={{ color: "#ffffff", fontSize: "0.9rem", display: "block" }}>{srv.name}</strong>
                    <span style={{ color: "#94a3b8", fontSize: "0.78125rem" }}>{srv.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="section section-light">
        <div className="container">
          <div style={{ display: "flex", flexDirection: "column", gap: "3.5rem" }}>
            {SERVICES.map((s, idx) => (
              <div
                key={s.slug}
                id={s.slug}
                style={{
                  background: "#ffffff",
                  border: "1px solid var(--slate-200)",
                  borderRadius: "16px",
                  padding: "2.5rem",
                  boxShadow: "var(--shadow-sm)",
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                  gap: "2.5rem",
                  alignItems: "center",
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
                    <span style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.875rem",
                      fontWeight: 800,
                      color: "var(--gold-600)",
                      background: "var(--gold-100)",
                      padding: "0.2rem 0.6rem",
                      borderRadius: "6px",
                    }}>
                      Service 0{idx + 1}
                    </span>
                    <span className="badge badge-navy">International Standard</span>
                  </div>

                  <h2 style={{ fontSize: "1.85rem", fontWeight: 800, marginBottom: "1rem", color: "var(--navy-950)" }}>
                    {s.name}
                  </h2>

                  <p style={{ fontSize: "1.05rem", color: "var(--slate-700)", lineHeight: 1.7, marginBottom: "1.5rem" }}>
                    {s.body}
                  </p>

                  <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                    <Link to={`/services/${s.slug}`} className="btn btn-navy">
                      Detailed Service Page <Icon name="arrowRight" size={16} />
                    </Link>
                    <Link to="/jobs" className="btn btn-outline-dark">
                      Browse Related Openings
                    </Link>
                  </div>
                </div>

                {/* Features Box */}
                <div style={{
                  background: "var(--slate-50)",
                  border: "1px solid var(--slate-200)",
                  borderRadius: "12px",
                  padding: "1.75rem",
                }}>
                  <h4 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--navy-900)", marginBottom: "1rem" }}>
                    Key Service Capabilities
                  </h4>
                  <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    {s.features.map((feat, i) => (
                      <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.625rem", fontSize: "0.875rem", color: "var(--slate-700)" }}>
                        <div style={{
                          width: "20px",
                          height: "20px",
                          borderRadius: "50%",
                          background: "var(--gold-100)",
                          color: "var(--gold-700)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          marginTop: "0.1rem",
                        }}>
                          <Icon name="check" size={12} />
                        </div>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function ServiceDetail() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug) || SERVICES[0];

  return (
    <div>
      {/* Header */}
      <section style={{
        background: "linear-gradient(135deg, #060d19 0%, #0f2038 100%)",
        color: "#ffffff",
        padding: "4.5rem 0",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
      }}>
        <div className="container">
          <Link to="/services" style={{ color: "var(--gold-400)", fontSize: "0.875rem", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: "0.35rem", marginBottom: "1rem" }}>
            ← Back to All Services
          </Link>
          <span className="eyebrow eyebrow-dark" style={{ display: "block" }}>
            <Icon name="award" size={16} /> Specialized Service Offering
          </span>
          <h1 style={{ fontSize: "2.75rem", fontWeight: 800, color: "#ffffff", marginBottom: "1rem" }}>
            {service.name}
          </h1>
          <p style={{ fontSize: "1.125rem", color: "var(--slate-300)", maxWidth: "700px", lineHeight: 1.6 }}>
            {service.short}
          </p>
        </div>
      </section>

      {/* Body Content */}
      <section className="section section-light">
        <div className="container container-narrow">
          <div className="card" style={{ padding: "2.5rem", marginBottom: "2.5rem" }}>
            <h2 style={{ fontSize: "1.75rem", fontWeight: 800, marginBottom: "1.25rem" }}>
              Overview & Methodology
            </h2>
            <p style={{ fontSize: "1.05rem", color: "var(--slate-700)", lineHeight: 1.8, marginBottom: "2rem" }}>
              {service.body}
            </p>

            <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "1rem" }}>
              What This Service Includes
            </h3>
            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.875rem", marginBottom: "2.5rem" }}>
              {service.features.map((f, i) => (
                <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", fontSize: "0.95rem", color: "var(--slate-700)" }}>
                  <Icon name="checkCircle" size={18} color="var(--gold-600)" style={{ flexShrink: 0, marginTop: "0.15rem" }} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <div style={{
              background: "var(--slate-50)",
              border: "1px solid var(--slate-200)",
              borderRadius: "10px",
              padding: "1.25rem 1.5rem",
              marginBottom: "2rem",
            }}>
              <h4 style={{ fontSize: "0.9375rem", fontWeight: 700, color: "var(--navy-950)", marginBottom: "0.5rem" }}>
                Candidate & Employer Interaction
              </h4>
              <p style={{ fontSize: "0.875rem", color: "var(--slate-600)", lineHeight: 1.6, margin: 0 }}>
                Candidates applying for roles under {service.name} undergo the complete 12-stage structured screening process, including the £300 consultation/deployment stage, international CV enhancement, and pre-interviews. Employers receive pre-vetted shortlists with full credential verification.
              </p>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
              <Link to="/candidate/register" className="btn btn-gold">
                Register as Candidate for this Service
              </Link>
              <Link to="/for-employers" className="btn btn-navy">
                Request Corporate Staffing Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
