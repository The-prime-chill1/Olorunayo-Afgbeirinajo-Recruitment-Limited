import React, { useState } from "react";
import { Link } from "react-router-dom";
import { COUNTRIES } from "../data";
import { Icon } from "../components/Icons";

export default function GlobalOpportunities() {
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCountryModal, setActiveCountryModal] = useState(null);

  const regions = ["All", "Europe", "North America", "Oceania", "Middle East", "Asia", "Africa"];

  const filteredCountries = COUNTRIES.filter((c) => {
    const matchesRegion = selectedRegion === "All" || c.region === selectedRegion;
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.popularFields.some(f => f.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesRegion && matchesSearch;
  });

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
          <span className="eyebrow eyebrow-dark"><Icon name="globe" size={16} /> Global Network</span>
          <h1 style={{ fontSize: "2.75rem", fontWeight: 800, color: "#ffffff", marginBottom: "1rem" }}>
            Global Destination Opportunities
          </h1>
          <p style={{ fontSize: "1.125rem", color: "var(--slate-300)", maxWidth: "700px", lineHeight: 1.6 }}>
            Explore international employment markets, visa frameworks, and shortage professions across 36+ authorized destination countries.
          </p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section style={{ backgroundColor: "#ffffff", borderBottom: "1px solid var(--slate-200)", padding: "1.25rem 0" }}>
        <div className="container">
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}>
            
            {/* Search Input */}
            <div style={{ position: "relative", minWidth: "280px", flex: "1 1 300px" }}>
              <Icon name="search" size={18} color="var(--slate-400)" style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)" }} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search country or profession..."
                className="form-control"
                style={{ paddingLeft: "2.75rem" }}
              />
            </div>

            {/* Region Tabs */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {regions.map((reg) => (
                <button
                  key={reg}
                  onClick={() => setSelectedRegion(reg)}
                  className={`btn btn-sm ${selectedRegion === reg ? "btn-navy" : "btn-outline-dark"}`}
                >
                  {reg}
                </button>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Grid of Countries */}
      <section className="section section-light">
        <div className="container">
          
          <div style={{ marginBottom: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "0.875rem", color: "var(--slate-600)" }}>
              Showing <strong>{filteredCountries.length}</strong> destination countries
            </span>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "1.75rem",
          }}>
            {filteredCountries.map((country) => (
              <div
                key={country.name}
                className="card"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "1rem" }}>
                    <div>
                      <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--navy-950)", marginBottom: "0.25rem" }}>
                        {country.name}
                      </h3>
                      <span className="badge badge-navy">{country.region}</span>
                    </div>
                    
                    <span style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.75rem",
                      fontWeight: 800,
                      color: country.activeJobs > 0 ? "var(--emerald-800)" : "var(--slate-500)",
                      background: country.activeJobs > 0 ? "var(--emerald-50)" : "var(--slate-100)",
                      border: "1px solid " + (country.activeJobs > 0 ? "var(--emerald-100)" : "var(--slate-200)"),
                      padding: "0.25rem 0.6rem",
                      borderRadius: "6px",
                    }}>
                      {country.activeJobs > 0 ? `${country.activeJobs} Active Roles` : "Register for Openings"}
                    </span>
                  </div>

                  <p style={{ fontSize: "0.875rem", color: "var(--slate-600)", lineHeight: 1.5, marginBottom: "1.25rem" }}>
                    {country.description}
                  </p>

                  <div style={{
                    background: "var(--slate-50)",
                    border: "1px solid var(--slate-200)",
                    borderRadius: "8px",
                    padding: "0.875rem",
                    fontSize: "0.8125rem",
                    marginBottom: "1rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.35rem",
                  }}>
                    <div>
                      <strong style={{ color: "var(--navy-900)" }}>Visa Pathway: </strong>
                      <span style={{ color: "var(--slate-700)" }}>{country.visaType}</span>
                    </div>
                    <div>
                      <strong style={{ color: "var(--navy-900)" }}>Work Permit: </strong>
                      <span style={{ color: "var(--slate-700)" }}>{country.workPermitReq}</span>
                    </div>
                    <div>
                      <strong style={{ color: "var(--navy-900)" }}>Est. Timeline: </strong>
                      <span style={{ color: "var(--slate-700)" }}>{country.processingTime}</span>
                    </div>
                  </div>

                  <div style={{ marginBottom: "1.25rem" }}>
                    <span style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", color: "var(--slate-500)", display: "block", marginBottom: "0.35rem" }}>
                      Key Shortage Professions:
                    </span>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem" }}>
                      {country.popularFields.map((f, i) => (
                        <span key={i} style={{ background: "var(--slate-100)", color: "var(--slate-700)", fontSize: "0.75rem", padding: "0.15rem 0.45rem", borderRadius: "4px" }}>
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "0.75rem", paddingTop: "1rem", borderTop: "1px solid var(--slate-100)" }}>
                  <button
                    onClick={() => setActiveCountryModal(country)}
                    className="btn btn-sm btn-outline-dark w-full"
                  >
                    Country Overview
                  </button>
                  <Link
                    to="/jobs"
                    className="btn btn-sm btn-gold w-full"
                  >
                    View Vacancies
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Country Detail Modal */}
      {activeCountryModal && (
        <div className="modal-overlay" onClick={() => setActiveCountryModal(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.25rem" }}>
              <div>
                <span className="eyebrow" style={{ marginBottom: "0.25rem" }}>{activeCountryModal.region} Destination</span>
                <h2 style={{ fontSize: "1.75rem", fontWeight: 800 }}>{activeCountryModal.name}</h2>
              </div>
              <button
                onClick={() => setActiveCountryModal(null)}
                style={{ background: "none", border: "none", cursor: "pointer", color: "var(--slate-400)" }}
              >
                <Icon name="x" size={24} />
              </button>
            </div>

            <p style={{ fontSize: "0.95rem", color: "var(--slate-700)", lineHeight: 1.6, marginBottom: "1.5rem" }}>
              {activeCountryModal.description}
            </p>

            <div style={{
              background: "var(--slate-50)",
              border: "1px solid var(--slate-200)",
              borderRadius: "10px",
              padding: "1.25rem",
              marginBottom: "1.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem",
            }}>
              <div>
                <strong style={{ color: "var(--navy-950)", display: "block", marginBottom: "0.2rem" }}>
                  Primary Work Visa Framework:
                </strong>
                <span style={{ color: "var(--slate-700)", fontSize: "0.9rem" }}>{activeCountryModal.visaType}</span>
              </div>

              <div>
                <strong style={{ color: "var(--navy-950)", display: "block", marginBottom: "0.2rem" }}>
                  Work Permit & Sponsoring Prerequisites:
                </strong>
                <span style={{ color: "var(--slate-700)", fontSize: "0.9rem" }}>{activeCountryModal.workPermitReq}</span>
              </div>

              <div>
                <strong style={{ color: "var(--navy-950)", display: "block", marginBottom: "0.2rem" }}>
                  Standard Processing & Embassy Timeline:
                </strong>
                <span style={{ color: "var(--slate-700)", fontSize: "0.9rem" }}>{activeCountryModal.processingTime}</span>
              </div>
            </div>

            <div style={{ marginBottom: "1.5rem" }}>
              <strong style={{ color: "var(--navy-950)", display: "block", marginBottom: "0.5rem" }}>
                Target Shortage Professions in {activeCountryModal.name}:
              </strong>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                {activeCountryModal.popularFields.map((f, i) => (
                  <span key={i} className="badge badge-navy" style={{ fontSize: "0.8125rem", padding: "0.35rem 0.75rem" }}>
                    {f}
                  </span>
                ))}
              </div>
            </div>

            <div style={{
              background: "rgba(207, 168, 78, 0.1)",
              border: "1px solid rgba(207, 168, 78, 0.3)",
              borderRadius: "8px",
              padding: "0.875rem 1rem",
              fontSize: "0.78125rem",
              color: "var(--slate-700)",
              marginBottom: "1.5rem",
            }}>
              <strong>Regulatory Notice:</strong> OARL assists candidates with CV optimization, interview preparation, and employer sponsorship matching. Final visa issuance remains under the statutory authority of the {activeCountryModal.name} immigration department.
            </div>

            <div style={{ display: "flex", gap: "0.75rem" }}>
              <Link to="/candidate/register" className="btn btn-gold w-full">
                Register for {activeCountryModal.name}
              </Link>
              <Link to="/jobs" className="btn btn-navy w-full">
                Browse Active Jobs
              </Link>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
