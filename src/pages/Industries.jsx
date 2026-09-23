import React, { useState } from "react";
import { Link } from "react-router-dom";
import { PROFESSIONAL_FIELDS, FLYER_INDUSTRIES } from "../data";
import { Icon } from "../components/Icons";

export default function Industries() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedField, setSelectedField] = useState(null);

  const filteredFields = PROFESSIONAL_FIELDS.filter((field) => {
    const matchName = field.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchProf = field.professions.some((p) => p.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchFocus = field.assessmentFocus?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchName || matchProf || matchFocus;
  });

  return (
    <div className="industries-page">
      {/* Hero Header */}
      <section style={{
        background: "linear-gradient(135deg, #060d19 0%, #0a2517 50%, #06152b 100%)",
        color: "#ffffff",
        padding: "4.5rem 0 3.5rem 0",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
        position: "relative",
      }}>
        <div className="container">
          <div style={{ maxWidth: "780px" }}>
            <span className="eyebrow eyebrow-dark" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
              <Icon name="grid" size={15} /> Industry Disciplines & Sectors
            </span>
            <h1 style={{ fontSize: "clamp(2rem, 4vw, 2.85rem)", fontWeight: 800, color: "#ffffff", lineHeight: 1.2, margin: "0.75rem 0 1rem 0" }}>
              Supported Professional Fields & Global Pathways
            </h1>
            <p style={{ fontSize: "1.0625rem", color: "#cbd5e1", lineHeight: 1.6, marginBottom: "2rem" }}>
              Our international recruitment framework is certified to verify, optimize, and deploy qualified talent across 28+ specialized disciplines with exact compliance matching.
            </p>

            {/* Search & Filter Bar */}
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              background: "rgba(255, 255, 255, 0.1)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              borderRadius: "12px",
              padding: "0.5rem 1rem",
              backdropFilter: "blur(8px)",
              maxWidth: "520px",
            }}>
              <Icon name="search" size={18} color="#94a3b8" />
              <input
                type="text"
                placeholder="Filter by title, specialization or skill..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  color: "#ffffff",
                  fontSize: "0.9375rem",
                  width: "100%",
                }}
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#94a3b8",
                    cursor: "pointer",
                    padding: 0,
                  }}
                >
                  <Icon name="x" size={16} />
                </button>
              )}
            </div>
          </div>

          {/* 6 Featured Flyer Sectors Banner */}
          <div style={{ marginTop: "3rem" }}>
            <div style={{
              fontSize: "0.8125rem",
              fontWeight: 800,
              color: "#F3C644",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: "1rem",
              display: "flex",
              alignItems: "center",
              gap: "0.4rem",
            }}>
              <Icon name="award" size={16} /> Featured High-Demand Global Sectors
            </div>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: "1rem",
            }}>
              {FLYER_INDUSTRIES.map((ind) => (
                <div
                  key={ind.name}
                  onClick={() => setSearchTerm(ind.name.split(" ")[0])}
                  style={{
                    background: "rgba(255, 255, 255, 0.06)",
                    border: "1px solid rgba(212, 175, 55, 0.3)",
                    borderRadius: "14px",
                    padding: "1.25rem",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-3px)";
                    e.currentTarget.style.borderColor = "#F3C644";
                    e.currentTarget.style.background = "rgba(212, 175, 55, 0.15)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.borderColor = "rgba(212, 175, 55, 0.3)";
                    e.currentTarget.style.background = "rgba(255, 255, 255, 0.06)";
                  }}
                >
                  <div style={{
                    width: "38px",
                    height: "38px",
                    borderRadius: "10px",
                    background: `${ind.color}25`,
                    color: ind.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "0.75rem",
                  }}>
                    <Icon name={ind.icon} size={20} />
                  </div>
                  <h4 style={{ color: "#ffffff", fontSize: "0.9375rem", fontWeight: 700, margin: "0 0 0.35rem 0" }}>
                    {ind.name}
                  </h4>
                  <div style={{ color: "#94a3b8", fontSize: "0.78125rem", lineHeight: 1.4 }}>
                    {ind.roles}
                  </div>
                  <div style={{ fontSize: "0.6875rem", fontWeight: 700, color: "#F3C644", marginTop: "0.6rem" }}>
                    ● {ind.demand}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Grid of Industries */}
      <section className="section section-light" style={{ padding: "3.5rem 0 5rem 0" }}>
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <h2 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--navy-950)", margin: 0 }}>
                {searchTerm ? `Matching Disciplines (${filteredFields.length})` : `All Verified Sectors (${PROFESSIONAL_FIELDS.length})`}
              </h2>
              <p style={{ color: "var(--slate-500)", fontSize: "0.875rem", margin: "0.25rem 0 0 0" }}>
                Select an industry discipline to begin candidate onboarding or review open requirements.
              </p>
            </div>
          </div>

          {filteredFields.length === 0 ? (
            <div style={{
              textAlign: "center",
              padding: "3.5rem 2rem",
              background: "#ffffff",
              borderRadius: "16px",
              border: "1px dashed var(--slate-300)",
            }}>
              <div style={{ color: "var(--slate-400)", marginBottom: "1rem" }}>
                <Icon name="search" size={36} />
              </div>
              <h3 style={{ fontSize: "1.125rem", color: "var(--navy-900)", marginBottom: "0.5rem" }}>No matching fields found</h3>
              <p style={{ color: "var(--slate-500)", fontSize: "0.875rem", marginBottom: "1.5rem" }}>Try searching for a different keyword or view all sectors.</p>
              <button onClick={() => setSearchTerm("")} className="btn btn-sm btn-gold">
                Reset Filter
              </button>
            </div>
          ) : (
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
              gap: "1.5rem",
            }}>
              {filteredFields.map((field) => (
                <div
                  key={field.name}
                  className="card"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    borderRadius: "14px",
                    padding: "1.5rem",
                    boxShadow: "0 4px 16px rgba(0,0,0,0.04)",
                  }}
                >
                  <div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
                      <div style={{
                        width: "42px",
                        height: "42px",
                        borderRadius: "10px",
                        background: "#f0fdf4",
                        color: "#15803d",
                        border: "1px solid #dcfce7",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}>
                        <Icon name="briefcase" size={20} />
                      </div>
                      <span className="badge badge-gold" style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
                        <Icon name="shieldCheck" size={12} /> Active Sourcing
                      </span>
                    </div>

                    <h3 style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--navy-950)", marginBottom: "0.75rem", lineHeight: 1.3 }}>
                      {field.name}
                    </h3>

                    <div style={{ marginBottom: "1.15rem" }}>
                      <span style={{ fontSize: "0.6875rem", fontWeight: 700, color: "var(--slate-500)", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: "0.45rem" }}>
                        Specializations:
                      </span>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
                        {field.professions.map((prof, i) => (
                          <span key={i} style={{
                            background: "#f8fafc",
                            border: "1px solid #e2e8f0",
                            color: "#334155",
                            fontSize: "0.75rem",
                            padding: "0.25rem 0.55rem",
                            borderRadius: "6px",
                            fontWeight: 500,
                          }}>
                            {prof}
                          </span>
                        ))}
                      </div>
                    </div>

                    {field.assessmentFocus && (
                      <div style={{
                        background: "#f8fafc",
                        border: "1px solid #e2e8f0",
                        borderRadius: "8px",
                        padding: "0.85rem",
                        fontSize: "0.8125rem",
                        marginBottom: "1.25rem",
                      }}>
                        <strong style={{ color: "var(--navy-900)", display: "block", marginBottom: "0.25rem", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                          Assessment & Verification Focus:
                        </strong>
                        <span style={{ color: "var(--slate-600)", lineHeight: 1.45, display: "block" }}>
                          {field.assessmentFocus}
                        </span>
                      </div>
                    )}
                  </div>

                  <div style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "0.5rem",
                    paddingTop: "1rem",
                    borderTop: "1px solid #f1f5f9",
                  }}>
                    <Link to="/candidate/register" className="btn btn-sm btn-gold" style={{ width: "100%", justifyContent: "center" }}>
                      Register
                    </Link>
                    <Link to="/jobs" className="btn btn-sm btn-outline-dark" style={{ width: "100%", justifyContent: "center" }}>
                      View Jobs
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

