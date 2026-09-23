import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { usePlatform } from "../../context/PlatformContext";
import { PROFESSIONAL_FIELDS, COUNTRIES } from "../../data";
import { Icon } from "../../components/Icons";

const VISA_TYPES = [
  "UK Skilled Worker Visa (Tier 2 CoS)",
  "UK Health & Care Worker Visa",
  "Canada Express Entry (LMIA-backed)",
  "Canada Atlantic Immigration Program",
  "Australia Employer Sponsored (TSS 482 Visa)",
  "Australia Skilled Employer Nominated (ENS 186)",
  "Germany Skilled Immigration Act (Fachkräfteeinwanderung)",
  "Germany EU Blue Card",
  "Ireland Critical Skills Employment Permit",
  "Ireland General Employment Permit",
  "UAE Employment Residence Visa",
  "Other (Full Details in Description)",
];

const RELOCATION_PACKAGES = [
  "Full Relocation Package (Flight + Accommodation)",
  "Partial Relocation Support (Flight Provided)",
  "Accommodation Provided (First 2 Months)",
  "Settling-in Allowance Only",
  "No Relocation Support",
];

const BENEFIT_OPTIONS = [
  "Certificate of Sponsorship (CoS)",
  "Return Flight Covered",
  "Temporary Accommodation (2 months)",
  "Permanent Accommodation Assistance",
  "NHS Pension / Equivalent",
  "Annual Leave (28 days+)",
  "Continuing Professional Development (CPD)",
  "Registration Fee Covered (NMC / GMC / HCPC)",
  "IELTS/OET Reimbursement",
  "BRP Card Assistance",
  "Family Dependent Visa Support",
  "Enhanced Pay After Probation",
];

const SPONSORSHIP_STATUS_OPTIONS = [
  { value: "full", label: "Full Sponsorship Provided (CoS Confirmed)", color: "#15803d" },
  { value: "partial", label: "Partial Sponsorship (Contribution to Costs)", color: "#d97706" },
  { value: "pending", label: "Sponsorship Pending Home Office Approval", color: "#7c3aed" },
  { value: "none", label: "No Sponsorship Available (Right to Work Required)", color: "#dc2626" },
];

export default function PostVacancy() {
  const { postNewJob, employerUser } = usePlatform();
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1=Job Details, 2=Sponsorship & Visa, 3=Benefits & Relocation, 4=Preview
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    // Step 1: Job Basics
    title: "",
    field: PROFESSIONAL_FIELDS[0]?.name || "Nursing & Midwifery",
    profession: "",
    country: employerUser?.country || "United Kingdom",
    city: "",
    salary: "",
    salaryPeriod: "per year",
    currency: "GBP",
    type: "Full-time Permanent",
    experience: "2+ Years",
    education: "",
    positions: 1,
    deadline: new Date(Date.now() + 1000 * 60 * 60 * 24 * 90).toISOString().split("T")[0],
    description: "",
    requirements: "",

    // Step 2: Sponsorship & Visa
    offersSponsorshipForInternational: true,
    sponsorshipStatus: "full",
    visaType: "UK Skilled Worker Visa (Tier 2 CoS)",
    cosAvailable: true,
    cosQuota: 5,
    licenseNumber: "",
    sponsorshipNotes: "",
    engishRequirements: "IELTS 7.0 Overall (minimum 6.5 per component) or OET Grade B",
    registrationRequired: "",
    rightToWorkCheck: true,

    // Step 3: Benefits & Relocation
    relocationPackage: "Full Relocation Package (Flight + Accommodation)",
    benefits: ["Certificate of Sponsorship (CoS)", "Return Flight Covered", "Temporary Accommodation (2 months)"],
    probationPeriod: "6 Months",
    noticePeriod: "1 Month",
    startDate: "Immediate / Within 3 Months",
    additionalBenefits: "",
  });

  const set = (field, value) => setFormData((p) => ({ ...p, [field]: value }));

  const toggleBenefit = (benefit) => {
    set("benefits", formData.benefits.includes(benefit)
      ? formData.benefits.filter((b) => b !== benefit)
      : [...formData.benefits, benefit]
    );
  };

  const currentSponsorshipOption = SPONSORSHIP_STATUS_OPTIONS.find((o) => o.value === formData.sponsorshipStatus);

  const handleSubmit = () => {
    const jobPayload = {
      ...formData,
      employer: employerUser?.companyName || "Organization",
      employerEmail: employerUser?.email || "",
      employerCountry: employerUser?.country || "United Kingdom",
      sponsorship: {
        offered: formData.offersSponsorshipForInternational,
        status: formData.sponsorshipStatus,
        visaType: formData.visaType,
        cosAvailable: formData.cosAvailable,
        cosQuota: formData.cosQuota,
        licenseNumber: formData.licenseNumber,
        notes: formData.sponsorshipNotes,
        englishRequirements: formData.engishRequirements,
        registrationRequired: formData.registrationRequired,
      },
      relocation: {
        package: formData.relocationPackage,
        benefits: formData.benefits,
        startDate: formData.startDate,
      },
      postedAt: new Date().toISOString(),
      status: "Active",
    };
    postNewJob(jobPayload);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ backgroundColor: "var(--slate-100)", minHeight: "calc(100vh - 120px)", padding: "4rem 0" }}>
        <div className="container" style={{ maxWidth: "600px", textAlign: "center" }}>
          <div style={{
            width: "80px", height: "80px", borderRadius: "50%",
            background: "var(--emerald-50)", color: "var(--emerald-600)",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 1.5rem auto",
          }}>
            <Icon name="checkCircle" size={44} />
          </div>
          <h1 style={{ fontSize: "2rem", fontWeight: 900, color: "var(--navy-950)", marginBottom: "0.75rem" }}>
            Vacancy Published!
          </h1>
          <p style={{ color: "var(--slate-600)", fontSize: "1rem", marginBottom: "0.5rem" }}>
            <strong>"{formData.title}"</strong> is now live on the OARL Global Jobs Board.
          </p>

          {/* Sponsorship Status Banner */}
          {formData.offersSponsorshipForInternational && (
            <div style={{
              background: "linear-gradient(135deg, rgba(16,185,129,0.1) 0%, rgba(5,150,105,0.15) 100%)",
              border: "1px solid rgba(16,185,129,0.4)",
              borderRadius: "12px",
              padding: "1.25rem 1.5rem",
              marginBottom: "1.5rem",
              textAlign: "left",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.75rem" }}>
                <Icon name="globe" size={18} color="var(--emerald-700)" />
                <strong style={{ color: "var(--emerald-900)", fontSize: "0.9375rem" }}>
                  International Sponsorship Confirmed
                </strong>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem", fontSize: "0.84375rem", color: "var(--slate-700)" }}>
                <div><span style={{ color: "var(--slate-500)" }}>Visa Type:</span> <strong>{formData.visaType}</strong></div>
                <div><span style={{ color: "var(--slate-500)" }}>CoS Quota:</span> <strong>{formData.cosQuota} positions</strong></div>
                <div><span style={{ color: "var(--slate-500)" }}>Relocation:</span> <strong>{formData.relocationPackage}</strong></div>
                <div><span style={{ color: "var(--slate-500)" }}>Benefits:</span> <strong>{formData.benefits.length} included</strong></div>
              </div>
            </div>
          )}

          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link to="/employer/dashboard" className="btn btn-gold">
              <Icon name="briefcase" size={16} /> Return to Employer Dashboard
            </Link>
            <button onClick={() => { setSubmitted(false); setStep(1); setFormData((p) => ({ ...p, title: "", description: "", city: "" })); }} className="btn btn-outline-dark">
              Post Another Vacancy
            </button>
          </div>
        </div>
      </div>
    );
  }

  const stepLabels = [
    { n: 1, label: "Job Details" },
    { n: 2, label: "Sponsorship & Visa" },
    { n: 3, label: "Benefits & Relocation" },
    { n: 4, label: "Preview & Publish" },
  ];

  if (!employerUser) {
    return (
      <div style={{ backgroundColor: "var(--slate-100)", minHeight: "calc(100vh - 120px)", padding: "5rem 0" }}>
        <div className="container" style={{ maxWidth: "600px", textAlign: "center" }}>
          <div className="card" style={{ padding: "3rem" }}>
            <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: "rgba(10, 22, 40, 0.08)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem auto" }}>
              <Icon name="briefcase" size={32} color="var(--navy-900)" />
            </div>
            <h2 style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "0.75rem" }}>
              Post Vacancy
            </h2>
            <p style={{ color: "var(--slate-600)", fontSize: "0.9375rem", lineHeight: 1.6, marginBottom: "2rem" }}>
              An authorized employer profile is required to publish international job vacancies and Certificate of Sponsorship opportunities.
            </p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <Link to="/employer/login" className="btn btn-gold">
                Employer Sign In
              </Link>
              <Link to="/employer/register" className="btn btn-navy">
                Register Organization
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: "var(--slate-100)", minHeight: "calc(100vh - 120px)", padding: "3.5rem 0" }}>
      <div className="container container-narrow">

        {/* Header */}
        <div style={{ marginBottom: "2rem" }}>
          <Link to="/employer/dashboard" style={{ color: "var(--slate-500)", fontSize: "0.875rem", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: "0.35rem", marginBottom: "0.75rem" }}>
            <Icon name="arrowLeft" size={14} /> Back to Employer Dashboard
          </Link>
          <h1 style={{ fontSize: "2.25rem", fontWeight: 900, color: "var(--navy-950)", margin: 0 }}>
            Post International Vacancy with Sponsorship
          </h1>
          <p style={{ color: "var(--slate-600)", fontSize: "0.9375rem", margin: "0.35rem 0 0 0" }}>
            Publishing for: <strong>{employerUser?.companyName || "Organization"}</strong> · {employerUser?.country || "International"}
          </p>
        </div>

        {/* Step Indicators */}
        <div style={{ display: "flex", alignItems: "center", marginBottom: "2rem", background: "#ffffff", border: "1px solid var(--slate-200)", borderRadius: "12px", padding: "1rem 1.5rem", gap: "0" }}>
          {stepLabels.map((s, i) => (
            <React.Fragment key={s.n}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1, cursor: s.n < step ? "pointer" : "default" }} onClick={() => s.n < step && setStep(s.n)}>
                <div style={{
                  width: "36px", height: "36px", borderRadius: "50%",
                  background: step > s.n ? "var(--emerald-600)" : step === s.n ? "var(--navy-950)" : "var(--slate-200)",
                  color: step >= s.n ? "#ffffff" : "var(--slate-500)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontWeight: 800, fontSize: "0.875rem", marginBottom: "0.35rem",
                  transition: "all 0.2s",
                }}>
                  {step > s.n ? <Icon name="check" size={16} /> : s.n}
                </div>
                <span style={{ fontSize: "0.6875rem", fontWeight: 700, color: step === s.n ? "var(--navy-950)" : "var(--slate-400)", textAlign: "center" }}>
                  {s.label}
                </span>
              </div>
              {i < stepLabels.length - 1 && (
                <div style={{ flex: 2, height: "2px", background: step > s.n ? "var(--emerald-500)" : "var(--slate-200)", transition: "background 0.3s" }} />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* ================================================================
            STEP 1: JOB DETAILS
            ================================================================ */}
        {step === 1 && (
          <div className="card" style={{ padding: "2.5rem" }}>
            <h2 style={{ fontSize: "1.35rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "1.5rem" }}>
              <Icon name="briefcase" size={20} style={{ verticalAlign: "middle", marginRight: "0.5rem" }} />
              Step 1 — Job Role Details
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Job Title *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => set("title", e.target.value)}
                  placeholder="e.g. Registered Critical Care Nurse, Senior Civil Engineer"
                  className="form-control"
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Professional Field *</label>
                  <select value={formData.field} onChange={(e) => set("field", e.target.value)} className="form-control form-select">
                    {PROFESSIONAL_FIELDS.map((f) => (
                      <option key={f.name} value={f.name}>{f.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Employment Type *</label>
                  <select value={formData.type} onChange={(e) => set("type", e.target.value)} className="form-control form-select">
                    <option value="Full-time Permanent">Full-time Permanent</option>
                    <option value="Fixed-term Contract">Fixed-term Contract</option>
                    <option value="Part-time Permanent">Part-time Permanent</option>
                    <option value="Casual / Bank">Casual / Bank</option>
                    <option value="Locum / Agency">Locum / Agency</option>
                  </select>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Destination Country *</label>
                  <select value={formData.country} onChange={(e) => set("country", e.target.value)} className="form-control form-select">
                    {COUNTRIES.map((c) => (
                      <option key={c.name} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">City / Region</label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => set("city", e.target.value)}
                    placeholder="e.g. London, Birmingham, Manchester"
                    className="form-control"
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Annual Salary / Compensation *</label>
                  <input
                    type="text"
                    required
                    value={formData.salary}
                    onChange={(e) => set("salary", e.target.value)}
                    placeholder="e.g. £33,706 – £42,000 (NHS Band 6)"
                    className="form-control"
                  />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Minimum Experience Required</label>
                  <select value={formData.experience} onChange={(e) => set("experience", e.target.value)} className="form-control form-select">
                    <option value="Fresh Graduate">Fresh Graduate (0-1 yr)</option>
                    <option value="1+ Years">1+ Years</option>
                    <option value="2+ Years">2+ Years</option>
                    <option value="3+ Years">3+ Years</option>
                    <option value="5+ Years">5+ Years (Senior)</option>
                    <option value="8+ Years">8+ Years (Principal / Specialist)</option>
                  </select>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Number of Positions *</label>
                  <input type="number" min="1" max="200" value={formData.positions} onChange={(e) => set("positions", Number(e.target.value))} className="form-control" />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Application Deadline</label>
                  <input type="date" value={formData.deadline} onChange={(e) => set("deadline", e.target.value)} className="form-control" />
                </div>
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Required Education / Qualifications</label>
                <input
                  type="text"
                  value={formData.education}
                  onChange={(e) => set("education", e.target.value)}
                  placeholder="e.g. BSc Nursing, RGN Registration, ACCA, BEng Civil Engineering"
                  className="form-control"
                />
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Role Description & Core Responsibilities *</label>
                <textarea
                  required
                  value={formData.description}
                  onChange={(e) => set("description", e.target.value)}
                  placeholder="Describe the role, department environment, key responsibilities, and what makes this opportunity exceptional for international candidates..."
                  className="form-control"
                  rows="5"
                />
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Key Skills & Requirements</label>
                <textarea
                  value={formData.requirements}
                  onChange={(e) => set("requirements", e.target.value)}
                  placeholder="e.g. Valid NMC Pin required, 2+ years ICU experience, BLS/ACLS certified, professional references..."
                  className="form-control"
                  rows="3"
                />
              </div>

              <button
                type="button"
                disabled={!formData.title || !formData.description || !formData.salary || !formData.city}
                onClick={() => setStep(2)}
                className="btn btn-gold w-full"
                style={{ marginTop: "0.5rem" }}
              >
                Next: Sponsorship & Visa Details <Icon name="arrowRight" size={16} />
              </button>
            </div>
          </div>
        )}

        {/* ================================================================
            STEP 2: SPONSORSHIP & VISA
            ================================================================ */}
        {step === 2 && (
          <div className="card" style={{ padding: "2.5rem" }}>
            <h2 style={{ fontSize: "1.35rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "0.35rem" }}>
              <Icon name="globe" size={20} style={{ verticalAlign: "middle", marginRight: "0.5rem" }} />
              Step 2 — International Sponsorship & Visa Details
            </h2>
            <p style={{ color: "var(--slate-500)", fontSize: "0.875rem", marginBottom: "1.75rem" }}>
              Configure visa sponsorship terms. This determines how OARL matches and deploys international candidates.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>

              {/* Sponsorship Toggle */}
              <div style={{
                background: formData.offersSponsorshipForInternational
                  ? "linear-gradient(135deg, rgba(5,150,105,0.08) 0%, rgba(16,185,129,0.12) 100%)"
                  : "var(--slate-50)",
                border: `2px solid ${formData.offersSponsorshipForInternational ? "var(--emerald-400)" : "var(--slate-200)"}`,
                borderRadius: "14px",
                padding: "1.5rem",
                transition: "all 0.2s",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
                  <div>
                    <h3 style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--navy-950)", margin: "0 0 0.25rem 0" }}>
                      <Icon name="shieldCheck" size={18} style={{ verticalAlign: "middle", marginRight: "0.4rem", color: "var(--emerald-700)" }} />
                      Offer International Sponsorship?
                    </h3>
                    <p style={{ fontSize: "0.84375rem", color: "var(--slate-600)", margin: 0 }}>
                      Enable this so OARL can match international candidates for this role and issue CoS documentation.
                    </p>
                  </div>
                  <div style={{ display: "flex", gap: "0.75rem" }}>
                    <button
                      type="button"
                      onClick={() => set("offersSponsorshipForInternational", true)}
                      className={formData.offersSponsorshipForInternational ? "btn btn-emerald" : "btn btn-outline-dark"}
                      style={{ padding: "0.5rem 1.25rem" }}
                    >
                      <Icon name="check" size={14} /> Yes — Offering Sponsorship
                    </button>
                    <button
                      type="button"
                      onClick={() => set("offersSponsorshipForInternational", false)}
                      className={!formData.offersSponsorshipForInternational ? "btn btn-ruby" : "btn btn-outline-dark"}
                      style={{ padding: "0.5rem 1.25rem" }}
                    >
                      <Icon name="x" size={14} /> No
                    </button>
                  </div>
                </div>
              </div>

              {formData.offersSponsorshipForInternational && (
                <>
                  {/* Sponsorship Status */}
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Sponsorship Status *</label>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                      {SPONSORSHIP_STATUS_OPTIONS.map((opt) => (
                        <label
                          key={opt.value}
                          style={{
                            display: "flex", alignItems: "center", gap: "0.75rem",
                            padding: "0.75rem 1rem", borderRadius: "8px", cursor: "pointer",
                            border: `1px solid ${formData.sponsorshipStatus === opt.value ? opt.color : "var(--slate-200)"}`,
                            background: formData.sponsorshipStatus === opt.value ? opt.color + "15" : "#ffffff",
                            transition: "all 0.15s",
                          }}
                        >
                          <input
                            type="radio"
                            name="sponsorshipStatus"
                            value={opt.value}
                            checked={formData.sponsorshipStatus === opt.value}
                            onChange={() => set("sponsorshipStatus", opt.value)}
                          />
                          <span style={{ fontSize: "0.875rem", fontWeight: formData.sponsorshipStatus === opt.value ? 700 : 500, color: formData.sponsorshipStatus === opt.value ? opt.color : "var(--slate-700)" }}>
                            {opt.label}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Visa Type */}
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Visa / Work Permit Type *</label>
                    <select value={formData.visaType} onChange={(e) => set("visaType", e.target.value)} className="form-control form-select">
                      {VISA_TYPES.map((v) => (
                        <option key={v} value={v}>{v}</option>
                      ))}
                    </select>
                  </div>

                  {/* CoS Details */}
                  <div style={{ background: "var(--slate-50)", border: "1px solid var(--slate-200)", borderRadius: "12px", padding: "1.25rem" }}>
                    <h4 style={{ fontSize: "0.9375rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "1rem" }}>
                      Certificate of Sponsorship (CoS) Details
                    </h4>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                      <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label">CoS Available?</label>
                        <select value={formData.cosAvailable ? "yes" : "no"} onChange={(e) => set("cosAvailable", e.target.value === "yes")} className="form-control form-select">
                          <option value="yes">Yes — CoS Ready to Issue</option>
                          <option value="no">No — Must Apply via OARL</option>
                        </select>
                      </div>
                      <div className="form-group" style={{ margin: 0 }}>
                        <label className="form-label">CoS Quota (No. of Positions)</label>
                        <input
                          type="number"
                          min="1"
                          max="500"
                          value={formData.cosQuota}
                          onChange={(e) => set("cosQuota", Number(e.target.value))}
                          className="form-control"
                        />
                      </div>
                    </div>
                    <div className="form-group" style={{ margin: "1rem 0 0 0" }}>
                      <label className="form-label">Sponsor Licence Number (Optional)</label>
                      <input
                        type="text"
                        value={formData.licenseNumber}
                        onChange={(e) => set("licenseNumber", e.target.value)}
                        placeholder="e.g. UKAS-202X-XXXXXX (UK Sponsor Licence)"
                        className="form-control"
                      />
                      <span style={{ fontSize: "0.75rem", color: "var(--slate-400)", marginTop: "0.25rem", display: "block" }}>
                        This will only be shared with matched & verified candidates.
                      </span>
                    </div>
                  </div>

                  {/* English & Registration Requirements */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">English Language Requirements</label>
                      <input
                        type="text"
                        value={formData.engishRequirements}
                        onChange={(e) => set("engishRequirements", e.target.value)}
                        placeholder="e.g. IELTS 7.0, OET Grade B, or equivalent"
                        className="form-control"
                      />
                    </div>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label">Registration / Licensing Required</label>
                      <input
                        type="text"
                        value={formData.registrationRequired}
                        onChange={(e) => set("registrationRequired", e.target.value)}
                        placeholder="e.g. NMC (UK), AHPRA (Australia), GMC, HCPC"
                        className="form-control"
                      />
                    </div>
                  </div>

                  {/* Additional Sponsorship Notes */}
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Sponsorship Notes & Additional Information</label>
                    <textarea
                      value={formData.sponsorshipNotes}
                      onChange={(e) => set("sponsorshipNotes", e.target.value)}
                      placeholder="Any specific sponsorship conditions, timelines, or details for international candidates..."
                      className="form-control"
                      rows="3"
                    />
                  </div>
                </>
              )}

              <div style={{ display: "flex", gap: "1rem" }}>
                <button type="button" onClick={() => setStep(1)} className="btn btn-outline-dark" style={{ flex: 1 }}>
                  <Icon name="arrowLeft" size={15} /> Back
                </button>
                <button type="button" onClick={() => setStep(3)} className="btn btn-gold" style={{ flex: 2 }}>
                  Next: Benefits & Relocation <Icon name="arrowRight" size={15} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            STEP 3: BENEFITS & RELOCATION
            ================================================================ */}
        {step === 3 && (
          <div className="card" style={{ padding: "2.5rem" }}>
            <h2 style={{ fontSize: "1.35rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "0.35rem" }}>
              <Icon name="award" size={20} style={{ verticalAlign: "middle", marginRight: "0.5rem" }} />
              Step 3 — Benefits & Relocation Package
            </h2>
            <p style={{ color: "var(--slate-500)", fontSize: "0.875rem", marginBottom: "1.75rem" }}>
              A strong benefits and relocation package dramatically improves international candidate acceptance rates.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>

              {/* Relocation Package */}
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Relocation Package Offered *</label>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  {RELOCATION_PACKAGES.map((pkg) => (
                    <label
                      key={pkg}
                      style={{
                        display: "flex", alignItems: "center", gap: "0.75rem",
                        padding: "0.75rem 1rem", borderRadius: "8px", cursor: "pointer",
                        border: `1px solid ${formData.relocationPackage === pkg ? "var(--navy-600)" : "var(--slate-200)"}`,
                        background: formData.relocationPackage === pkg ? "rgba(15,31,64,0.06)" : "#ffffff",
                        transition: "all 0.15s",
                      }}
                    >
                      <input
                        type="radio"
                        name="relocationPackage"
                        value={pkg}
                        checked={formData.relocationPackage === pkg}
                        onChange={() => set("relocationPackage", pkg)}
                      />
                      <span style={{ fontSize: "0.875rem", fontWeight: formData.relocationPackage === pkg ? 700 : 500 }}>{pkg}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Benefits Checkboxes */}
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Included Benefits & Support (select all that apply)</label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
                  {BENEFIT_OPTIONS.map((benefit) => {
                    const isChecked = formData.benefits.includes(benefit);
                    return (
                      <label
                        key={benefit}
                        style={{
                          display: "flex", alignItems: "flex-start", gap: "0.6rem",
                          padding: "0.6rem 0.85rem", borderRadius: "8px", cursor: "pointer",
                          border: `1px solid ${isChecked ? "var(--emerald-400)" : "var(--slate-200)"}`,
                          background: isChecked ? "rgba(16,185,129,0.06)" : "#ffffff",
                          fontSize: "0.8125rem", transition: "all 0.15s",
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleBenefit(benefit)}
                          style={{ marginTop: "0.1rem", flexShrink: 0 }}
                        />
                        <span style={{ fontWeight: isChecked ? 700 : 500, color: isChecked ? "var(--emerald-800)" : "var(--slate-700)" }}>
                          {benefit}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Probation Period</label>
                  <select value={formData.probationPeriod} onChange={(e) => set("probationPeriod", e.target.value)} className="form-control form-select">
                    <option>3 Months</option>
                    <option>6 Months</option>
                    <option>No Probation</option>
                  </select>
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Notice Period</label>
                  <select value={formData.noticePeriod} onChange={(e) => set("noticePeriod", e.target.value)} className="form-control form-select">
                    <option>1 Month</option>
                    <option>2 Months</option>
                    <option>3 Months</option>
                  </select>
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Expected Start Date</label>
                  <input
                    type="text"
                    value={formData.startDate}
                    onChange={(e) => set("startDate", e.target.value)}
                    placeholder="e.g. Immediate, 3 Months"
                    className="form-control"
                  />
                </div>
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Additional Benefits / Perks</label>
                <textarea
                  value={formData.additionalBenefits}
                  onChange={(e) => set("additionalBenefits", e.target.value)}
                  placeholder="e.g. Employee Assistance Programme, private healthcare, gym membership, subsidised meals..."
                  className="form-control"
                  rows="3"
                />
              </div>

              <div style={{ display: "flex", gap: "1rem" }}>
                <button type="button" onClick={() => setStep(2)} className="btn btn-outline-dark" style={{ flex: 1 }}>
                  <Icon name="arrowLeft" size={15} /> Back
                </button>
                <button type="button" onClick={() => setStep(4)} className="btn btn-gold" style={{ flex: 2 }}>
                  Preview & Publish <Icon name="arrowRight" size={15} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================
            STEP 4: PREVIEW & PUBLISH
            ================================================================ */}
        {step === 4 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>

            {/* Job Summary Card */}
            <div className="card" style={{ padding: "2rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.5rem", flexWrap: "wrap", gap: "1rem" }}>
                <div>
                  <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.5rem", flexWrap: "wrap" }}>
                    <span className="badge badge-navy">{formData.field}</span>
                    <span className="badge badge-gold">{formData.type}</span>
                    {formData.offersSponsorshipForInternational && (
                      <span style={{ background: "#dcfce7", color: "#15803d", fontSize: "0.7rem", fontWeight: 800, padding: "0.2rem 0.55rem", borderRadius: "6px", display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
                        <Icon name="globe" size={11} /> SPONSORED
                      </span>
                    )}
                  </div>
                  <h2 style={{ fontSize: "1.75rem", fontWeight: 900, color: "var(--navy-950)", margin: "0 0 0.25rem 0" }}>
                    {formData.title || "Role Title"}
                  </h2>
                  <p style={{ color: "var(--slate-600)", fontSize: "0.9375rem", margin: 0 }}>
                    {employerUser?.companyName || "Organization"} · {formData.city}, {formData.country}
                  </p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "1.5rem", fontWeight: 900, color: "var(--emerald-700)" }}>{formData.salary}</div>
                  <div style={{ fontSize: "0.8125rem", color: "var(--slate-500)" }}>{formData.positions} position{formData.positions > 1 ? "s" : ""} · Closing {formData.deadline}</div>
                </div>
              </div>

              <p style={{ fontSize: "0.9375rem", color: "var(--slate-700)", lineHeight: 1.7, borderTop: "1px solid var(--slate-100)", paddingTop: "1.25rem" }}>
                {formData.description}
              </p>
            </div>

            {/* Sponsorship Summary Card */}
            {formData.offersSponsorshipForInternational && (
              <div style={{
                background: "linear-gradient(135deg, #0a1628 0%, #1e3a63 100%)",
                color: "#ffffff",
                borderRadius: "16px",
                padding: "2rem",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1.25rem" }}>
                  <Icon name="globe" size={22} color="var(--gold-400)" />
                  <h3 style={{ fontSize: "1.2rem", fontWeight: 800, margin: 0, color: "#ffffff" }}>
                    International Sponsorship Package
                  </h3>
                  <span style={{
                    marginLeft: "auto",
                    background: currentSponsorshipOption?.color + "25",
                    border: `1px solid ${currentSponsorshipOption?.color}`,
                    color: currentSponsorshipOption?.color,
                    fontSize: "0.75rem",
                    fontWeight: 800,
                    padding: "0.2rem 0.65rem",
                    borderRadius: "6px",
                  }}>
                    {currentSponsorshipOption?.label}
                  </span>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem", marginBottom: "1.25rem" }}>
                  {[
                    { label: "Visa Route", value: formData.visaType },
                    { label: "CoS Available", value: formData.cosAvailable ? `Yes — ${formData.cosQuota} positions` : "To be arranged" },
                    { label: "English Requirements", value: formData.engishRequirements },
                    { label: "Registration Required", value: formData.registrationRequired || "Refer to description" },
                    { label: "Relocation Package", value: formData.relocationPackage },
                    { label: "Expected Start", value: formData.startDate },
                  ].map((item, i) => (
                    <div key={i} style={{ background: "rgba(255,255,255,0.07)", borderRadius: "8px", padding: "0.875rem" }}>
                      <span style={{ fontSize: "0.6875rem", color: "var(--slate-400)", display: "block", textTransform: "uppercase", fontWeight: 700, marginBottom: "0.25rem" }}>{item.label}</span>
                      <strong style={{ fontSize: "0.84375rem", color: "#ffffff" }}>{item.value}</strong>
                    </div>
                  ))}
                </div>

                {formData.benefits.length > 0 && (
                  <div>
                    <span style={{ fontSize: "0.6875rem", color: "var(--slate-400)", textTransform: "uppercase", fontWeight: 700, display: "block", marginBottom: "0.5rem" }}>
                      Included Benefits ({formData.benefits.length})
                    </span>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                      {formData.benefits.map((b, i) => (
                        <span key={i} style={{ background: "rgba(207,168,78,0.15)", border: "1px solid rgba(207,168,78,0.35)", color: "var(--gold-300)", fontSize: "0.75rem", fontWeight: 600, padding: "0.2rem 0.6rem", borderRadius: "5px" }}>
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Notice */}
            <div style={{ background: "#fff7ed", border: "1px solid #fed7aa", borderRadius: "10px", padding: "1rem 1.25rem", fontSize: "0.84375rem", color: "#7c2d12" }}>
              <strong>Before Publishing:</strong> By posting this vacancy you confirm that your company holds a valid sponsor licence (if applicable), the role meets immigration salary thresholds, and all information provided is accurate. OARL will review the posting and match pre-screened international candidates within 5-7 business days.
            </div>

            <div style={{ display: "flex", gap: "1rem" }}>
              <button type="button" onClick={() => setStep(3)} className="btn btn-outline-dark" style={{ flex: 1 }}>
                <Icon name="arrowLeft" size={15} /> Edit
              </button>
              <button type="button" onClick={handleSubmit} className="btn btn-gold" style={{ flex: 2, padding: "1rem" }}>
                <Icon name="globe" size={16} /> Publish Vacancy to OARL Global Jobs Board
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
