import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { usePlatform } from "../context/PlatformContext";
import { COUNTRIES, PROFESSIONAL_FIELDS } from "../data";
import { Icon } from "../components/Icons";

export default function Jobs() {
  const { jobs, currentCandidate, applyForJob, setActiveRole } = usePlatform();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("All");
  const [selectedField, setSelectedField] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [activeJobModal, setActiveJobModal] = useState(null);
  const [appliedNotice, setAppliedNotice] = useState(null);

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = job.title.toLowerCase().includes(search.toLowerCase()) ||
                          job.employer.toLowerCase().includes(search.toLowerCase()) ||
                          job.description.toLowerCase().includes(search.toLowerCase());
    const matchesCountry = selectedCountry === "All" || job.country === selectedCountry;
    const matchesField = selectedField === "All" || job.field === selectedField;
    const matchesType = selectedType === "All" || job.type.includes(selectedType);

    return matchesSearch && matchesCountry && matchesField && matchesType;
  });

  const handleApply = (job) => {
    if (!currentCandidate) {
      setActiveRole("candidate");
      navigate("/candidate/register");
      return;
    }
    applyForJob(job.id);
    setAppliedNotice(job.title);
    setTimeout(() => setAppliedNotice(null), 4000);
  };

  const isApplied = (jobId) => {
    return currentCandidate?.appliedJobs?.includes(jobId);
  };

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
          <span className="eyebrow eyebrow-dark"><Icon name="search" size={16} /> Verified Vacancies</span>
          <h1 style={{ fontSize: "2.75rem", fontWeight: 800, color: "#ffffff", marginBottom: "1rem" }}>
            Available Global Opportunities
          </h1>
          <p style={{ fontSize: "1.125rem", color: "var(--slate-300)", maxWidth: "700px", lineHeight: 1.6 }}>
            Browse active international vacancies with verified visa-sponsoring employers across healthcare, IT, engineering, finance, logistics, and skilled sectors.
          </p>
        </div>
      </section>

      {/* Main Filter & Job Board Area */}
      <section className="section section-light">
        <div className="container">
          
          {appliedNotice && (
            <div style={{
              background: "var(--emerald-50)",
              border: "1px solid var(--emerald-500)",
              color: "var(--emerald-900)",
              padding: "1rem 1.25rem",
              borderRadius: "10px",
              marginBottom: "1.5rem",
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              animation: "fadeIn 0.2s ease-out",
            }}>
              <Icon name="checkCircle" size={20} color="var(--emerald-600)" />
              <div>
                <strong>Application Logged:</strong> Your profile has been submitted for <em>{appliedNotice}</em>. Track your status in the Candidate Portal!
              </div>
            </div>
          )}

          {/* Search Bar & Multi-Filters */}
          <div style={{
            background: "#ffffff",
            border: "1px solid var(--slate-200)",
            borderRadius: "14px",
            padding: "1.5rem",
            boxShadow: "var(--shadow-sm)",
            marginBottom: "2rem",
          }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem", alignItems: "flex-end" }}>
              
              {/* Keyword Search */}
              <div style={{ flex: "2 1 240px" }}>
                <label className="form-label">Search Keywords</label>
                <div style={{ position: "relative" }}>
                  <Icon name="search" size={16} color="var(--slate-400)" style={{ position: "absolute", left: "0.875rem", top: "50%", transform: "translateY(-50%)" }} />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Job title, skills, employer..."
                    className="form-control"
                    style={{ paddingLeft: "2.5rem" }}
                  />
                </div>
              </div>

              {/* Country Filter */}
              <div>
                <label className="form-label">Destination Country</label>
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="form-control form-select"
                >
                  <option value="All">All Countries (36+)</option>
                  {COUNTRIES.map((c) => (
                    <option key={c.name} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>

              {/* Field Filter */}
              <div>
                <label className="form-label">Professional Field</label>
                <select
                  value={selectedField}
                  onChange={(e) => setSelectedField(e.target.value)}
                  className="form-control form-select"
                >
                  <option value="All">All Professional Fields</option>
                  {PROFESSIONAL_FIELDS.map((f) => (
                    <option key={f.name} value={f.name}>{f.name}</option>
                  ))}
                </select>
              </div>

              {/* Job Type Filter */}
              <div>
                <label className="form-label">Employment Type</label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="form-control form-select"
                >
                  <option value="All">All Employment Types</option>
                  <option value="Full-time">Full-time Permanent</option>
                  <option value="Contract">Fixed-term Contract</option>
                </select>
              </div>

              {/* Reset */}
              <div>
                <button
                  onClick={() => { setSearch(""); setSelectedCountry("All"); setSelectedField("All"); setSelectedType("All"); }}
                  className="btn btn-outline-dark w-full"
                >
                  <Icon name="refresh" size={14} /> Reset Filters
                </button>
              </div>

            </div>
          </div>

          {/* Results Summary */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
            <span style={{ fontSize: "0.9375rem", color: "var(--slate-600)" }}>
              Found <strong>{filteredJobs.length}</strong> active verified vacancies
            </span>
          </div>

          {/* Jobs Listing */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {filteredJobs.length === 0 ? (
              <div className="card" style={{ textAlign: "center", padding: "4rem 2rem" }}>
                <Icon name="search" size={40} color="var(--slate-400)" style={{ margin: "0 auto 1rem auto" }} />
                <h3 style={{ fontSize: "1.25rem", color: "var(--navy-950)", marginBottom: "0.5rem" }}>No matching vacancies found</h3>
                <p style={{ color: "var(--slate-600)", maxWidth: "480px", margin: "0 auto 1.5rem auto" }}>
                  Try broadening your search filters or register your profile to be automatically matched when relevant vacancies open.
                </p>
                <button onClick={() => { setSearch(""); setSelectedCountry("All"); setSelectedField("All"); setSelectedType("All"); }} className="btn btn-gold">
                  Clear All Filters
                </button>
              </div>
            ) : (
              filteredJobs.map((job) => (
                <div
                  key={job.id}
                  className="card"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                    gap: "1.5rem",
                    alignItems: "center",
                    borderLeft: "4px solid var(--navy-800)",
                  }}
                >
                  {/* Left Column: Job Info */}
                  <div style={{ flex: "2 1 340px" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                      <span className="badge badge-navy">{job.field}</span>
                      <span className="badge badge-gold">{job.type}</span>
                      <span style={{ fontSize: "0.75rem", color: "var(--slate-400)" }}>Posted: {job.postedDate}</span>
                    </div>

                    <h3 style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "0.35rem" }}>
                      {job.title}
                    </h3>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", color: "var(--slate-600)", fontSize: "0.875rem", marginBottom: "0.75rem" }}>
                      <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                        <Icon name="building" size={15} color="var(--slate-500)" /> {job.employer}
                      </span>
                      <span style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                        <Icon name="mapPin" size={15} color="var(--slate-500)" /> {job.city ? `${job.city}, ` : ""}{job.country}
                      </span>
                      <span style={{ display: "flex", alignItems: "center", gap: "0.35rem", fontWeight: 700, color: "var(--emerald-700)" }}>
                        <Icon name="creditCard" size={15} /> {job.salary}
                      </span>
                    </div>

                    <p style={{ fontSize: "0.875rem", color: "var(--slate-600)", lineHeight: 1.5, margin: 0 }}>
                      {job.description.slice(0, 160)}...
                    </p>
                  </div>

                  {/* Right Column: Actions */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem", justifyContent: "center", alignItems: "flex-end" }}>
                    <div style={{ width: "100%", maxWidth: "240px", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                      <button
                        onClick={() => setActiveJobModal(job)}
                        className="btn btn-sm btn-outline-dark w-full"
                      >
                        View Full Details & Specs
                      </button>

                      <button
                        onClick={() => handleApply(job)}
                        disabled={isApplied(job.id)}
                        className={`btn btn-sm ${isApplied(job.id) ? "btn-emerald" : "btn-gold"} w-full`}
                      >
                        {isApplied(job.id) ? (
                          <>
                            <Icon name="checkCircle" size={15} /> Applied
                          </>
                        ) : (
                          <>
                            <Icon name="arrowRight" size={15} /> Apply for Role
                          </>
                        )}
                      </button>
                    </div>

                    <span style={{ fontSize: "0.71875rem", color: "var(--slate-400)" }}>
                      Deadline: {job.deadline} · {job.positions} openings
                    </span>
                  </div>

                </div>
              ))
            )}
          </div>

        </div>
      </section>

      {/* Job Details Modal */}
      {activeJobModal && (
        <div className="modal-overlay" onClick={() => setActiveJobModal(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "760px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.25rem" }}>
              <div>
                <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.5rem" }}>
                  <span className="badge badge-navy">{activeJobModal.field}</span>
                  <span className="badge badge-gold">{activeJobModal.type}</span>
                </div>
                <h2 style={{ fontSize: "1.65rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "0.25rem" }}>
                  {activeJobModal.title}
                </h2>
                <div style={{ display: "flex", gap: "1rem", color: "var(--slate-600)", fontSize: "0.875rem" }}>
                  <span><strong>Employer:</strong> {activeJobModal.employer}</span>
                  <span><strong>Location:</strong> {activeJobModal.city ? `${activeJobModal.city}, ` : ""}{activeJobModal.country}</span>
                </div>
              </div>

              <button
                onClick={() => setActiveJobModal(null)}
                style={{ background: "none", border: "none", cursor: "pointer", color: "var(--slate-400)" }}
              >
                <Icon name="x" size={24} />
              </button>
            </div>

            {/* Compensation & Specs Box */}
            <div style={{
              background: "var(--slate-50)",
              border: "1px solid var(--slate-200)",
              borderRadius: "10px",
              padding: "1rem 1.25rem",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
              gap: "1rem",
              marginBottom: "1.5rem",
            }}>
              <div>
                <span style={{ fontSize: "0.75rem", color: "var(--slate-500)", display: "block" }}>Annual Salary / Rate</span>
                <strong style={{ color: "var(--emerald-800)", fontSize: "0.95rem" }}>{activeJobModal.salary}</strong>
              </div>
              <div>
                <span style={{ fontSize: "0.75rem", color: "var(--slate-500)", display: "block" }}>Experience Required</span>
                <strong style={{ color: "var(--navy-900)", fontSize: "0.95rem" }}>{activeJobModal.experience}</strong>
              </div>
              <div>
                <span style={{ fontSize: "0.75rem", color: "var(--slate-500)", display: "block" }}>Education / Credentials</span>
                <strong style={{ color: "var(--navy-900)", fontSize: "0.95rem" }}>{activeJobModal.education}</strong>
              </div>
              <div>
                <span style={{ fontSize: "0.75rem", color: "var(--slate-500)", display: "block" }}>Application Deadline</span>
                <strong style={{ color: "var(--navy-900)", fontSize: "0.95rem" }}>{activeJobModal.deadline}</strong>
              </div>
            </div>

            {/* Description */}
            <h4 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.5rem" }}>Job Summary</h4>
            <p style={{ fontSize: "0.9rem", color: "var(--slate-700)", lineHeight: 1.6, marginBottom: "1.25rem" }}>
              {activeJobModal.description}
            </p>

            {/* Responsibilities */}
            {activeJobModal.responsibilities && (
              <div style={{ marginBottom: "1.25rem" }}>
                <h4 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.5rem" }}>Key Responsibilities</h4>
                <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                  {activeJobModal.responsibilities.map((r, i) => (
                    <li key={i} style={{ display: "flex", gap: "0.5rem", fontSize: "0.875rem", color: "var(--slate-700)" }}>
                      <Icon name="check" size={15} color="var(--gold-600)" style={{ flexShrink: 0, marginTop: "0.15rem" }} />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Requirements */}
            {activeJobModal.requirements && (
              <div style={{ marginBottom: "1.5rem" }}>
                <h4 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.5rem" }}>Candidate Prerequisites</h4>
                <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                  {activeJobModal.requirements.map((req, i) => (
                    <li key={i} style={{ display: "flex", gap: "0.5rem", fontSize: "0.875rem", color: "var(--slate-700)" }}>
                      <Icon name="shieldCheck" size={15} color="var(--navy-700)" style={{ flexShrink: 0, marginTop: "0.15rem" }} />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div style={{ display: "flex", gap: "0.75rem", paddingTop: "1rem", borderTop: "1px solid var(--slate-200)" }}>
              <button
                onClick={() => { handleApply(activeJobModal); setActiveJobModal(null); }}
                disabled={isApplied(activeJobModal.id)}
                className={`btn ${isApplied(activeJobModal.id) ? "btn-emerald" : "btn-gold"} w-full`}
              >
                {isApplied(activeJobModal.id) ? "Application Submitted" : "Submit Application with Verified Profile"}
              </button>
              <button
                onClick={() => setActiveJobModal(null)}
                className="btn btn-outline-dark"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
