import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { usePlatform } from "../../context/PlatformContext";
import { Icon } from "../../components/Icons";
import { COMPANY_INFO, EMPLOYER_FEE_SCHEDULE, EMPLOYER_REQUIREMENTS } from "../../data";

const STAFFING_FEE = 3500;

export default function EmployerDashboard() {
  const {
    employerUser,
    jobs,
    allCandidates,
    dispatchJobOffer,
    setActiveRole,
  } = usePlatform();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("applicants");
  const [selectedCandidateModal, setSelectedCandidateModal] = useState(null);
  const [interviewModalCand, setInterviewModalCand] = useState(null);
  const [offerModalCand, setOfferModalCand] = useState(null);

  // Fee schedule filter inside dashboard
  const [dashFeeFilter, setDashFeeFilter] = useState("All");
  const [dashFeeSearch, setDashFeeSearch] = useState("");

  // Payment tab state
  const [selectedForHire, setSelectedForHire] = useState([]); // array of candidate IDs
  const [paymentStage, setPaymentStage] = useState("select"); // select | review | submit | confirmed
  const [paymentMethod, setPaymentMethod] = useState("bank");
  const [paymentForm, setPaymentForm] = useState({
    senderName: employerUser?.companyName || "",
    senderBank: "",
    reference: "",
    date: new Date().toISOString().split("T")[0],
  });
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);

  const [interviewForm, setInterviewForm] = useState({
    date: new Date(Date.now() + 86400000 * 4).toISOString().split("T")[0],
    time: "11:00 GMT",
    interviewers: "Hiring Manager & Lead Specialist",
    method: "Video (Microsoft Teams)",
  });

  const [offerForm, setOfferForm] = useState({
    position: "Registered Staff Nurse",
    salary: "£35,000 GBP / Year",
    benefits: "Certificate of Sponsorship (CoS) + Relocation Allowance + 2 Months Free Housing",
  });

  // Calculate fee per candidate based on role
  const getCandidateFee = (cand) => {
    const role = cand?.experience?.role || cand?.profile?.role || cand?.role || "";
    const match = EMPLOYER_FEE_SCHEDULE.find((f) =>
      f.position.toLowerCase().includes(role.toLowerCase()) ||
      role.toLowerCase().includes(f.position.toLowerCase())
    );
    if (!match) return 3000;
    const num = parseInt(match.fee.replace(/[^0-9]/g, ""), 10);
    return isNaN(num) ? 3500 : num;
  };

  // Employer's vacancies
  const myJobs = jobs.filter(
    (j) => employerUser?.postedJobs?.includes(j.id) || (employerUser?.companyName && j.employer?.includes(employerUser.companyName.split(" ")[0]))
  );

  const hiredCandidates = allCandidates.filter((c) => c.jobOffer?.status === "Accepted");
  const totalSpent = hiredCandidates.reduce((sum, c) => sum + getCandidateFee(c), 0);
  const totalOwed = selectedForHire.reduce((sum, id) => {
    const cand = allCandidates.find((c) => c.id === id);
    return sum + (cand ? getCandidateFee(cand) : 3000);
  }, 0);

  const handleScheduleInterview = (e) => {
    e.preventDefault();
    alert(`Interview scheduled for ${interviewModalCand?.account?.fullName} on ${interviewForm.date} at ${interviewForm.time}.`);
    setInterviewModalCand(null);
  };

  const handleSendOffer = (e) => {
    e.preventDefault();
    dispatchJobOffer({
      employer: employerUser?.companyName || "Employer",
      position: offerForm.position,
      salary: offerForm.salary,
    }, offerModalCand?.id);
    setOfferModalCand(null);
  };

  const toggleCandidateHire = (id) => {
    setSelectedForHire((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setPaymentStage("confirmed");
    setPaymentConfirmed(true);
  };

  const TABS = [
    { key: "applicants", label: "Candidate Pool", icon: "users", count: allCandidates.length },
    { key: "vacancies", label: "My Vacancies", icon: "briefcase", count: myJobs.length },
    { key: "payment", label: "Staffing Payment", icon: "creditCard", count: selectedForHire.length || null },
    { key: "placed", label: "Placed Staff", icon: "award", count: hiredCandidates.length },
    { key: "requirements", label: "Employer Requirements & Fees", icon: "shieldCheck" },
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
              Employer Portal Access
            </h2>
            <p style={{ color: "var(--slate-600)", fontSize: "0.9375rem", lineHeight: 1.6, marginBottom: "2rem" }}>
              Please sign in with your corporate credentials or register your organization to access international candidate pools, post vacancies, and review sponsorships.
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
    <div style={{ backgroundColor: "var(--slate-100)", minHeight: "calc(100vh - 120px)", padding: "3rem 0" }}>
      <div className="container">

        {/* ===== EMPLOYER HEADER ===== */}
        <div style={{
          background: "linear-gradient(135deg, #0a1628 0%, #1e3a63 100%)",
          color: "#ffffff",
          borderRadius: "16px",
          padding: "2rem 2.5rem",
          marginBottom: "2rem",
          boxShadow: "var(--shadow-lg)",
          display: "flex", flexWrap: "wrap",
          alignItems: "center", justifyContent: "space-between", gap: "1.5rem",
        }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
              <span className="badge badge-emerald">Verified Sponsoring Employer</span>
              <span style={{ fontSize: "0.8125rem", color: "var(--slate-300)" }}>{employerUser.industry} · {employerUser.country}</span>
            </div>
            <h1 style={{ fontSize: "2rem", fontWeight: 800, color: "#ffffff", margin: 0 }}>{employerUser.companyName}</h1>
            <p style={{ color: "var(--slate-300)", fontSize: "0.9375rem", margin: "0.25rem 0 0 0" }}>
              {employerUser.contactPerson} · {employerUser.email}
            </p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            <button
              onClick={() => setActiveTab("payment")}
              className="btn btn-gold btn-sm"
            >
              <Icon name="creditCard" size={15} /> Pay Staffing Fee
            </button>
            <Link to="/employer/post-vacancy" className="btn btn-sm btn-outline-white">
              <Icon name="plus" size={15} /> Post Vacancy
            </Link>
            <button onClick={() => { setActiveRole("candidate"); navigate("/"); }} className="btn btn-sm btn-outline-white">
              Sign Out
            </button>
          </div>
        </div>

        {/* ===== KPI METRICS ===== */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "1.25rem", marginBottom: "2rem" }}>
          {[
            { label: "Active Vacancies", value: myJobs.length, color: "var(--navy-950)" },
            { label: "Available Candidates", value: allCandidates.length, color: "var(--gold-600)" },
            { label: "Pending Selection", value: selectedForHire.length, color: "var(--navy-700)" },
            { label: "Staff Placed", value: hiredCandidates.length, color: "var(--emerald-700)" },
            { label: "Total Paid (£)", value: "£" + totalSpent.toLocaleString(), color: "var(--emerald-700)" },
          ].map((kpi, i) => (
            <div key={i} className="card" style={{ padding: "1.25rem" }}>
              <span style={{ fontSize: "0.75rem", color: "var(--slate-500)", textTransform: "uppercase", fontWeight: 700, display: "block", marginBottom: "0.25rem" }}>
                {kpi.label}
              </span>
              <strong style={{ fontSize: "1.75rem", color: kpi.color, fontWeight: 800 }}>{kpi.value}</strong>
            </div>
          ))}
        </div>

        {/* ===== TAB NAVIGATION ===== */}
        <div style={{ display: "flex", borderBottom: "1px solid var(--slate-200)", marginBottom: "2rem", gap: "0.25rem", overflowX: "auto" }}>
          {TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              style={{
                display: "flex", alignItems: "center", gap: "0.5rem",
                padding: "0.75rem 1.25rem", border: "none", background: "none",
                borderBottom: activeTab === tab.key ? "3px solid var(--gold-500)" : "3px solid transparent",
                color: activeTab === tab.key ? "var(--navy-950)" : "var(--slate-500)",
                fontWeight: activeTab === tab.key ? 700 : 600,
                fontSize: "0.9rem", cursor: "pointer", whiteSpace: "nowrap",
              }}
            >
              <Icon name={tab.icon} size={15} /> {tab.label}
              {tab.count > 0 && (
                <span style={{
                  fontSize: "0.7rem", fontWeight: 800, padding: "0.1rem 0.45rem",
                  borderRadius: "10px", background: activeTab === tab.key ? "var(--gold-100)" : "var(--slate-200)",
                  color: activeTab === tab.key ? "var(--gold-800)" : "var(--slate-600)",
                }}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* =========================================================================
            TAB 1: CANDIDATE POOL
            ========================================================================= */}
        {activeTab === "applicants" && (
          <div className="card" style={{ padding: "2rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem", flexWrap: "wrap", gap: "1rem" }}>
              <div>
                <h3 style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--navy-950)", margin: 0 }}>
                  Pre-Screened International Talent Pool
                </h3>
                <p style={{ color: "var(--slate-500)", fontSize: "0.875rem", margin: "0.25rem 0 0 0" }}>
                  All candidates have completed CV enhancement, pre-interview screening, and technical assessment. Select candidates to hire and proceed to <strong>Staffing Payment</strong>.
                </p>
              </div>
              {selectedForHire.length > 0 && (
                <button onClick={() => setActiveTab("payment")} className="btn btn-gold">
                  <Icon name="creditCard" size={16} /> Proceed to Payment ({selectedForHire.length} selected — £{(selectedForHire.length * STAFFING_FEE).toLocaleString()})
                </button>
              )}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {allCandidates.map((cand) => {
                const isSelected = selectedForHire.includes(cand.id);
                return (
                  <div
                    key={cand.id || cand.account?.fullName}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                      gap: "1.25rem",
                      padding: "1.25rem",
                      background: isSelected ? "rgba(16,185,129,0.05)" : "var(--slate-50)",
                      border: "1px solid " + (isSelected ? "var(--emerald-400)" : "var(--slate-200)"),
                      borderRadius: "10px",
                      alignItems: "center",
                      transition: "border-color 0.2s",
                    }}
                  >
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.25rem" }}>
                        <h4 style={{ fontSize: "1.05rem", fontWeight: 800, color: "var(--navy-950)", margin: 0 }}>
                          {cand.account?.fullName}
                        </h4>
                        <span className="badge badge-navy" style={{ fontSize: "0.65rem" }}>{cand.personal?.nationality}</span>
                      </div>
                      <p style={{ fontSize: "0.875rem", color: "var(--slate-700)", margin: "0 0 0.35rem 0" }}>
                        <strong>{cand.professional?.profession}</strong> · {cand.professional?.experience} yrs exp
                      </p>
                      <div style={{ fontSize: "0.78125rem", color: "var(--slate-500)" }}>
                        {cand.professional?.education} · Skills: {cand.professional?.skills?.split(",").slice(0, 2).join(", ")}
                      </div>
                    </div>

                    <div>
                      <div style={{ fontSize: "0.8125rem", color: "var(--slate-700)", marginBottom: "0.25rem" }}>
                        <strong>Assessment: </strong>
                        <span style={{ color: "var(--emerald-700)", fontWeight: 800 }}>
                          {cand.assessment?.score ? `${cand.assessment.score}/100 (${cand.assessment.grade})` : "Passed (90%+)"}
                        </span>
                      </div>
                      <div style={{ fontSize: "0.78125rem", color: "var(--slate-500)" }}>
                        Target: {cand.professional?.preferredCountries?.join(", ")}
                      </div>
                      {cand.jobOffer?.status === "Accepted" && (
                        <span className="badge badge-emerald" style={{ fontSize: "0.65rem", marginTop: "0.35rem" }}>Already Placed</span>
                      )}
                    </div>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", justifyContent: "flex-end" }}>
                      <button onClick={() => setSelectedCandidateModal(cand)} className="btn btn-sm btn-outline-dark">
                        <Icon name="eye" size={13} /> View Profile
                      </button>
                      <button onClick={() => setInterviewModalCand(cand)} className="btn btn-sm btn-navy">
                        <Icon name="calendar" size={13} /> Interview
                      </button>
                      <button
                        onClick={() => toggleCandidateHire(cand.id)}
                        className={"btn btn-sm " + (isSelected ? "btn-ruby" : "btn-emerald")}
                      >
                        <Icon name={isSelected ? "x" : "userPlus"} size={13} />
                        {isSelected ? "Deselect" : "Select to Hire — £500"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 2: MY VACANCIES
            ========================================================================= */}
        {activeTab === "vacancies" && (
          <div>
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem", flexWrap: "wrap", gap: "1rem" }}>
              <div>
                <h3 style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--navy-950)", margin: "0 0 0.2rem 0" }}>Active International Vacancies</h3>
                <p style={{ fontSize: "0.84375rem", color: "var(--slate-500)", margin: 0 }}>
                  {myJobs.filter(j => j.offersSponsorshipForInternational || j.sponsorship?.offered).length} of {myJobs.length} vacancies offer international sponsorship
                </p>
              </div>
              <div style={{ display: "flex", gap: "0.75rem" }}>
                <Link to="/employer/post-vacancy" className="btn btn-gold">
                  <Icon name="globe" size={15} /> Post Sponsored Vacancy
                </Link>
              </div>
            </div>

            {/* Vacancy Cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {myJobs.map((j) => {
                const hasSponsorship = j.offersSponsorshipForInternational || j.sponsorship?.offered;
                const visaType = j.visaType || j.sponsorship?.visaType || "CoS Available";
                const cosQuota = j.cosQuota || j.sponsorship?.cosQuota;
                const relocation = j.relocationPackage || j.relocation?.package;
                const benefits = j.benefits || j.relocation?.benefits || [];

                return (
                  <div
                    key={j.id}
                    style={{
                      background: "#ffffff",
                      border: hasSponsorship ? "1px solid rgba(16,185,129,0.35)" : "1px solid var(--slate-200)",
                      borderRadius: "14px",
                      overflow: "hidden",
                      boxShadow: "var(--shadow-sm)",
                    }}
                  >
                    {/* Top bar for sponsored roles */}
                    {hasSponsorship && (
                      <div style={{
                        background: "linear-gradient(90deg, #065f46 0%, #0d9488 100%)",
                        color: "#ffffff",
                        padding: "0.4rem 1.25rem",
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                      }}>
                        <Icon name="globe" size={13} />
                        INTERNATIONAL SPONSORSHIP OFFERED — {visaType}
                      </div>
                    )}

                    <div style={{ padding: "1.5rem" }}>
                      {/* Title row */}
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "0.75rem", marginBottom: "1rem" }}>
                        <div>
                          <div style={{ display: "flex", gap: "0.4rem", marginBottom: "0.4rem", flexWrap: "wrap" }}>
                            <span className="badge badge-navy" style={{ fontSize: "0.65rem" }}>{j.field}</span>
                            <span className="badge badge-gold" style={{ fontSize: "0.65rem" }}>{j.type}</span>
                            {j.positions > 1 && (
                              <span style={{ background: "var(--slate-100)", color: "var(--slate-600)", fontSize: "0.65rem", fontWeight: 700, padding: "0.15rem 0.5rem", borderRadius: "4px" }}>
                                {j.positions} positions
                              </span>
                            )}
                          </div>
                          <h4 style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--navy-950)", margin: "0 0 0.2rem 0" }}>{j.title}</h4>
                          <span style={{ fontSize: "0.84375rem", color: "var(--slate-600)" }}>
                            {j.employer || employerUser.companyName} · {j.city ? `${j.city}, ` : ""}{j.country}
                          </span>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <div style={{ fontSize: "1.15rem", fontWeight: 800, color: "var(--emerald-700)" }}>{j.salary}</div>
                          <div style={{ fontSize: "0.75rem", color: "var(--slate-400)" }}>
                            {j.deadline ? `Closes ${j.deadline}` : "Open deadline"}
                          </div>
                          <span className={hasSponsorship ? "badge badge-emerald" : "badge badge-navy"} style={{ fontSize: "0.65rem", marginTop: "0.25rem" }}>
                            {j.status || "Active"}
                          </span>
                        </div>
                      </div>

                      {/* Sponsorship Detail Grid */}
                      {hasSponsorship && (
                        <div style={{
                          background: "linear-gradient(135deg, rgba(6,95,70,0.05) 0%, rgba(16,185,129,0.07) 100%)",
                          border: "1px solid rgba(16,185,129,0.2)",
                          borderRadius: "10px",
                          padding: "1rem",
                          marginBottom: "1rem",
                        }}>
                          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "0.75rem", fontSize: "0.8125rem" }}>
                            {cosQuota && (
                              <div>
                                <span style={{ color: "var(--slate-500)", display: "block", fontSize: "0.6875rem", fontWeight: 700, textTransform: "uppercase" }}>CoS Quota</span>
                                <strong style={{ color: "var(--emerald-800)" }}>{cosQuota} positions available</strong>
                              </div>
                            )}
                            {j.engishRequirements || j.sponsorship?.englishRequirements ? (
                              <div>
                                <span style={{ color: "var(--slate-500)", display: "block", fontSize: "0.6875rem", fontWeight: 700, textTransform: "uppercase" }}>English Requirement</span>
                                <strong style={{ color: "var(--navy-900)" }}>{j.engishRequirements || j.sponsorship?.englishRequirements}</strong>
                              </div>
                            ) : null}
                            {relocation && (
                              <div>
                                <span style={{ color: "var(--slate-500)", display: "block", fontSize: "0.6875rem", fontWeight: 700, textTransform: "uppercase" }}>Relocation</span>
                                <strong style={{ color: "var(--navy-900)" }}>{relocation}</strong>
                              </div>
                            )}
                            {j.registrationRequired || j.sponsorship?.registrationRequired ? (
                              <div>
                                <span style={{ color: "var(--slate-500)", display: "block", fontSize: "0.6875rem", fontWeight: 700, textTransform: "uppercase" }}>Registration</span>
                                <strong style={{ color: "var(--navy-900)" }}>{j.registrationRequired || j.sponsorship?.registrationRequired}</strong>
                              </div>
                            ) : null}
                          </div>
                          {/* Benefits tags */}
                          {benefits.length > 0 && (
                            <div style={{ marginTop: "0.75rem", display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
                              {benefits.slice(0, 5).map((b, i) => (
                                <span key={i} style={{
                                  background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.25)",
                                  color: "var(--emerald-700)", fontSize: "0.6875rem", fontWeight: 700,
                                  padding: "0.15rem 0.5rem", borderRadius: "4px",
                                }}>
                                  {b}
                                </span>
                              ))}
                              {benefits.length > 5 && (
                                <span style={{ fontSize: "0.6875rem", color: "var(--slate-500)", padding: "0.15rem 0.35rem" }}>
                                  +{benefits.length - 5} more
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Description snippet */}
                      {j.description && (
                        <p style={{ fontSize: "0.84375rem", color: "var(--slate-600)", lineHeight: 1.6, marginBottom: "0.75rem" }}>
                          {j.description.length > 180 ? j.description.slice(0, 180) + "..." : j.description}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}

              {myJobs.length === 0 && (
                <div style={{ textAlign: "center", padding: "4rem 2rem", color: "var(--slate-400)", background: "#ffffff", border: "2px dashed var(--slate-200)", borderRadius: "16px" }}>
                  <Icon name="globe" size={44} style={{ margin: "0 auto 1rem auto", opacity: 0.4 }} />
                  <h4 style={{ color: "var(--navy-800)", fontWeight: 800, marginBottom: "0.5rem" }}>No Vacancies Posted Yet</h4>
                  <p style={{ maxWidth: "420px", margin: "0 auto 1.5rem auto", fontSize: "0.9rem", lineHeight: 1.6 }}>
                    Post your first vacancy with full international sponsorship details — visa type, CoS quota, relocation package, and benefits — to attract pre-screened OARL candidates.
                  </p>
                  <Link to="/employer/post-vacancy" className="btn btn-gold">
                    <Icon name="globe" size={16} /> Post Sponsored International Vacancy
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 3: STAFFING PAYMENT — £500 PER HIRE
            ========================================================================= */}
        {activeTab === "payment" && (
          <div>
            {paymentStage === "confirmed" ? (
              /* ---- PAYMENT CONFIRMED ---- */
              <div className="card" style={{ padding: "3rem", textAlign: "center" }}>
                <Icon name="checkCircle" size={56} color="var(--emerald-600)" style={{ margin: "0 auto 1.25rem auto" }} />
                <h2 style={{ fontSize: "1.75rem", fontWeight: 900, color: "var(--navy-950)", marginBottom: "0.5rem" }}>
                  Payment Receipt Submitted!
                </h2>
                <p style={{ color: "var(--slate-600)", fontSize: "0.9375rem", maxWidth: "480px", margin: "0 auto 1.5rem auto" }}>
                  Your £{totalOwed.toLocaleString()} staffing fee receipt for <strong>{selectedForHire.length}</strong> candidate{selectedForHire.length !== 1 ? "s" : ""} has been submitted to OARL for verification. Our team will confirm within 24 hours and proceed with deployment arrangements.
                </p>
                <div style={{ background: "var(--emerald-50)", border: "1px solid var(--emerald-300)", borderRadius: "10px", padding: "1.25rem", maxWidth: "400px", margin: "0 auto 2rem auto", fontSize: "0.875rem", color: "var(--emerald-900)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.35rem" }}>
                    <span>Candidates Selected:</span>
                    <strong>{selectedForHire.length}</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.35rem" }}>
                    <span>Fee per Hire:</span>
                    <strong>£{STAFFING_FEE}</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid var(--emerald-200)", paddingTop: "0.5rem", marginTop: "0.5rem" }}>
                    <strong>Total Paid:</strong>
                    <strong style={{ color: "var(--emerald-700)", fontSize: "1.1rem" }}>£{totalOwed.toLocaleString()}</strong>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
                  <button onClick={() => { setPaymentStage("select"); setSelectedForHire([]); setPaymentConfirmed(false); }} className="btn btn-navy">
                    Select More Candidates
                  </button>
                  <a href={COMPANY_INFO.whatsappLink || `https://wa.me/${COMPANY_INFO.whatsapp.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener noreferrer" className="btn btn-emerald">
                    <Icon name="messageSquare" size={15} /> Confirm via WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))", gap: "2rem", alignItems: "flex-start" }}>

                {/* Left: Select Candidates to Pay For */}
                <div className="card" style={{ padding: "1.75rem" }}>
                  <h3 style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "0.35rem" }}>
                    Select Candidates to Hire
                  </h3>
                  <p style={{ color: "var(--slate-500)", fontSize: "0.85rem", marginBottom: "1.25rem" }}>
                    Tick each candidate you wish to hire. A flat fee of <strong style={{ color: "var(--gold-700)" }}>£{STAFFING_FEE} per person</strong> applies.
                  </p>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", maxHeight: "480px", overflowY: "auto" }}>
                    {allCandidates.map((cand) => {
                      const isSelected = selectedForHire.includes(cand.id);
                      const alreadyPlaced = cand.jobOffer?.status === "Accepted";
                      return (
                        <label
                          key={cand.id}
                          style={{
                            display: "flex", alignItems: "center", gap: "0.9rem",
                            padding: "0.9rem 1rem",
                            borderRadius: "8px",
                            border: "1px solid " + (isSelected ? "var(--emerald-400)" : "var(--slate-200)"),
                            background: isSelected ? "rgba(16,185,129,0.05)" : alreadyPlaced ? "var(--emerald-50)" : "var(--slate-50)",
                            cursor: alreadyPlaced ? "not-allowed" : "pointer",
                            transition: "all 0.15s",
                            opacity: alreadyPlaced ? 0.65 : 1,
                          }}
                        >
                          <input
                            type="checkbox"
                            disabled={alreadyPlaced}
                            checked={isSelected}
                            onChange={() => toggleCandidateHire(cand.id)}
                            style={{ width: "18px", height: "18px", accentColor: "var(--emerald-600)", flexShrink: 0 }}
                          />
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontWeight: 700, color: "var(--navy-950)", fontSize: "0.9375rem" }}>
                              {cand.account?.fullName}
                            </div>
                            <div style={{ fontSize: "0.78125rem", color: "var(--slate-500)" }}>
                              {cand.professional?.profession} · {cand.personal?.nationality}
                            </div>
                          </div>
                          <div style={{ fontSize: "0.8125rem", fontWeight: 700 }}>
                            {alreadyPlaced
                              ? <span style={{ color: "var(--emerald-600)" }}>Placed</span>
                              : <span style={{ color: isSelected ? "var(--emerald-700)" : "var(--slate-400)" }}>
                                  {isSelected ? "✓ £500" : "£500"}
                                </span>
                            }
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Right: Payment Form */}
                <div>
                  {/* Payment Summary */}
                  <div style={{
                    background: "linear-gradient(135deg, #0a1628 0%, #1a3050 100%)",
                    borderRadius: "14px", padding: "1.75rem", marginBottom: "1.5rem", color: "#ffffff",
                  }}>
                    <h3 style={{ color: "var(--gold-400)", fontWeight: 800, marginBottom: "1rem", fontSize: "1.1rem" }}>
                      Payment Summary
                    </h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", fontSize: "0.9rem", marginBottom: "1.25rem" }}>
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span style={{ color: "var(--slate-400)" }}>Candidates Selected:</span>
                        <strong>{selectedForHire.length}</strong>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span style={{ color: "var(--slate-400)" }}>Fee per Hire:</span>
                        <strong style={{ color: "var(--gold-400)" }}>£{STAFFING_FEE}</strong>
                      </div>
                      <div style={{ height: "1px", background: "rgba(255,255,255,0.1)", margin: "0.35rem 0" }} />
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <strong style={{ fontSize: "1rem" }}>Total Due:</strong>
                        <strong style={{ fontSize: "1.75rem", color: "var(--gold-400)" }}>£{totalOwed.toLocaleString()}</strong>
                      </div>
                    </div>

                    <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: "8px", padding: "1rem", fontSize: "0.8125rem" }}>
                      <div style={{ color: "var(--gold-400)", fontWeight: 700, marginBottom: "0.5rem" }}>Pay by Bank Transfer to:</div>
                      <div style={{ color: "#e2e8f0", lineHeight: 1.7 }}>
                        <div><strong>Account Name:</strong> Olorunayo Afigbeirinajo Recruitment Ltd</div>
                        <div><strong>Bank:</strong> Barclays Bank UK</div>
                        <div><strong>Sort Code:</strong> 20-00-00</div>
                        <div><strong>Account Number:</strong> 73924801</div>
                        <div><strong>IBAN:</strong> GB29 BKID 0001 2345 6789 01</div>
                        <div style={{ marginTop: "0.5rem", color: "var(--gold-400)" }}>
                          <strong>Reference:</strong> OARL-EMP-{employerUser.companyName?.slice(0, 6).toUpperCase().replace(/\s/g, "")}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Payment Receipt Upload Form */}
                  <div className="card" style={{ padding: "1.75rem" }}>
                    <h3 style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "1rem" }}>
                      Submit Payment Receipt
                    </h3>

                    {selectedForHire.length === 0 ? (
                      <div style={{ textAlign: "center", padding: "2rem 0", color: "var(--slate-400)" }}>
                        <Icon name="users" size={34} style={{ margin: "0 auto 0.75rem auto", opacity: 0.5 }} />
                        <p style={{ margin: 0, fontSize: "0.875rem" }}>Select at least one candidate on the left before submitting payment.</p>
                      </div>
                    ) : (
                      <form onSubmit={handlePaymentSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                        <div className="form-group" style={{ margin: 0 }}>
                          <label className="form-label">Payment Method</label>
                          <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)} className="form-control form-select">
                            <option value="bank">Bank Transfer (Barclays UK)</option>
                            <option value="wire">International Wire Transfer</option>
                            <option value="online">Online Banking / Faster Payments</option>
                          </select>
                        </div>

                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                          <div className="form-group" style={{ margin: 0 }}>
                            <label className="form-label">Sender / Company Name *</label>
                            <input
                              type="text" required
                              value={paymentForm.senderName}
                              onChange={(e) => setPaymentForm({ ...paymentForm, senderName: e.target.value })}
                              className="form-control"
                            />
                          </div>
                          <div className="form-group" style={{ margin: 0 }}>
                            <label className="form-label">Sending Bank *</label>
                            <input
                              type="text" required placeholder="e.g. HSBC UK"
                              value={paymentForm.senderBank}
                              onChange={(e) => setPaymentForm({ ...paymentForm, senderBank: e.target.value })}
                              className="form-control"
                            />
                          </div>
                        </div>

                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                          <div className="form-group" style={{ margin: 0 }}>
                            <label className="form-label">Transaction Reference *</label>
                            <input
                              type="text" required placeholder="Bank transaction ID"
                              value={paymentForm.reference}
                              onChange={(e) => setPaymentForm({ ...paymentForm, reference: e.target.value })}
                              className="form-control"
                            />
                          </div>
                          <div className="form-group" style={{ margin: 0 }}>
                            <label className="form-label">Payment Date *</label>
                            <input
                              type="date" required
                              value={paymentForm.date}
                              onChange={(e) => setPaymentForm({ ...paymentForm, date: e.target.value })}
                              className="form-control"
                            />
                          </div>
                        </div>

                        <div style={{
                          background: "var(--navy-50)", border: "1px solid var(--navy-200)",
                          borderRadius: "8px", padding: "0.875rem 1rem",
                          display: "flex", alignItems: "flex-start", gap: "0.6rem",
                          fontSize: "0.8125rem", color: "var(--navy-800)",
                        }}>
                          <Icon name="info" size={15} color="var(--navy-700)" style={{ flexShrink: 0, marginTop: "1px" }} />
                          <span>
                            After submitting your receipt, OARL will verify payment within <strong>24 business hours</strong> and confirm the deployment of your selected candidate{selectedForHire.length !== 1 ? "s" : ""} via email and WhatsApp.
                          </span>
                        </div>

                        <button type="submit" className="btn btn-gold w-full" style={{ fontSize: "1rem", padding: "0.875rem" }}>
                          <Icon name="send" size={17} /> Submit £{totalOwed.toLocaleString()} Payment Receipt
                        </button>

                        <p style={{ fontSize: "0.78125rem", color: "var(--slate-500)", textAlign: "center", margin: 0 }}>
                          Questions? WhatsApp: <a href={COMPANY_INFO.whatsappLink || `https://wa.me/${COMPANY_INFO.whatsapp.replace(/[^0-9]/g, "")}`} target="_blank" rel="noopener noreferrer" style={{ color: "var(--emerald-700)", fontWeight: 600 }}>{COMPANY_INFO.whatsapp}</a>
                        </p>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
            TAB 4: PLACED STAFF
            ========================================================================= */}
        {activeTab === "placed" && (
          <div className="card" style={{ padding: "2rem" }}>
            <h3 style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "0.35rem" }}>
              Successfully Placed International Staff
            </h3>
            <p style={{ color: "var(--slate-500)", fontSize: "0.875rem", marginBottom: "1.5rem" }}>
              Candidates who have accepted employment offers from your organisation through OARL.
            </p>

            {hiredCandidates.length === 0 ? (
              <div style={{ textAlign: "center", padding: "3rem 0", color: "var(--slate-400)" }}>
                <Icon name="award" size={44} style={{ margin: "0 auto 0.75rem auto", opacity: 0.4 }} />
                <h4 style={{ color: "var(--slate-600)", marginBottom: "0.5rem" }}>No Staff Placed Yet</h4>
                <p style={{ fontSize: "0.875rem", margin: 0 }}>
                  Browse the <button onClick={() => setActiveTab("applicants")} style={{ background: "none", border: "none", color: "var(--navy-700)", fontWeight: 700, cursor: "pointer", padding: 0 }}>Candidate Pool</button> to select and hire international professionals.
                </p>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {hiredCandidates.map((cand) => (
                  <div key={cand.id} style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: "1.5rem", padding: "1.25rem", background: "rgba(16,185,129,0.05)", border: "1px solid var(--emerald-300)", borderRadius: "10px", alignItems: "center" }}>
                    <div>
                      <h4 style={{ fontSize: "1.05rem", fontWeight: 800, color: "var(--navy-950)", margin: "0 0 0.25rem 0" }}>
                        {cand.account?.fullName}
                      </h4>
                      <p style={{ fontSize: "0.8125rem", color: "var(--slate-600)", margin: 0 }}>
                        {cand.jobOffer?.position} · {cand.jobOffer?.annualSalary}
                      </p>
                    </div>
                    <div style={{ fontSize: "0.8125rem", color: "var(--slate-600)" }}>
                      <div>Started: {cand.jobOffer?.acceptedDate || "TBC"}</div>
                      <div>Offer Sent: {cand.jobOffer?.sentToEmail}</div>
                    </div>
                    <span className="badge badge-emerald">Active</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
            TAB 5: EMPLOYER REQUIREMENTS & OFFICIAL FEE SCHEDULE
            ========================================================================= */}
        {activeTab === "requirements" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            
            {/* Header Banner */}
            <div className="card" style={{
              background: "linear-gradient(135deg, #071322 0%, #0c1e36 100%)",
              color: "#ffffff",
              padding: "2.5rem",
              borderRadius: "16px",
              border: "1px solid rgba(207, 168, 78, 0.35)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                <span className="badge badge-gold">Official Governance & Rate Card</span>
                <span style={{ fontSize: "0.8125rem", color: "var(--slate-300)" }}>Olorunayo Afigbeirinajo Recruitment Limited</span>
              </div>
              <h2 style={{ fontSize: "1.85rem", fontWeight: 800, color: "#ffffff", margin: "0.25rem 0 0.75rem 0" }}>
                Sponsoring Employer Requirements &amp; Professional Fee Schedule
              </h2>
              <p style={{ color: "var(--slate-300)", fontSize: "0.9375rem", lineHeight: 1.6, maxWidth: "760px", margin: 0 }}>
                Review mandatory international sponsorship compliance standards and our transparent recruitment fee schedule per successful candidate across 30 specialist disciplines.
              </p>
            </div>

            {/* Sponsoring Employer Requirements */}
            <div className="card" style={{ padding: "2rem" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem", flexWrap: "wrap", gap: "1rem" }}>
                <div>
                  <h3 style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--navy-950)", margin: "0 0 0.25rem 0" }}>
                    Sponsoring Employer Compliance Standards
                  </h3>
                  <p style={{ color: "var(--slate-500)", fontSize: "0.875rem", margin: 0 }}>
                    Mandatory operational, legal, and pastoral requirements for international talent deployment.
                  </p>
                </div>
                <span className="badge badge-emerald">6 Active Standards</span>
              </div>

              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                gap: "1.25rem",
              }}>
                {EMPLOYER_REQUIREMENTS.map((req) => (
                  <div
                    key={req.code}
                    style={{
                      background: "var(--slate-50)",
                      border: "1px solid var(--slate-200)",
                      borderRadius: "12px",
                      padding: "1.25rem",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <div>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.75rem" }}>
                        <span style={{
                          fontFamily: "var(--font-mono, monospace)",
                          fontSize: "0.7rem",
                          fontWeight: 800,
                          color: "var(--navy-800)",
                          background: "var(--navy-100)",
                          padding: "0.2rem 0.5rem",
                          borderRadius: "4px",
                        }}>
                          {req.code}
                        </span>
                        <Icon name={req.icon} size={18} color="var(--navy-700)" />
                      </div>
                      <h4 style={{ fontSize: "0.95rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "0.4rem" }}>
                        {req.title}
                      </h4>
                      <p style={{ color: "var(--slate-600)", fontSize: "0.8125rem", lineHeight: 1.5, margin: "0 0 0.75rem 0" }}>
                        {req.summary}
                      </p>
                    </div>
                    <div style={{
                      fontSize: "0.75rem",
                      color: "var(--slate-500)",
                      background: "#ffffff",
                      padding: "0.6rem 0.8rem",
                      borderRadius: "6px",
                      border: "1px solid var(--slate-200)",
                      lineHeight: 1.45,
                    }}>
                      {req.details}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Professional Recruitment Fee Schedule */}
            <div className="card" style={{ padding: "2rem" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem", flexWrap: "wrap", gap: "1rem" }}>
                <div>
                  <h3 style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--navy-950)", margin: "0 0 0.25rem 0" }}>
                    Recruitment Fee Schedule per Successful Candidate
                  </h3>
                  <p style={{ color: "var(--slate-500)", fontSize: "0.875rem", margin: 0 }}>
                    Fixed placement tariff for 30 positions. Due only upon confirmed hire and visa processing readiness.
                  </p>
                </div>

                {/* Search */}
                <div style={{ minWidth: "260px" }}>
                  <input
                    type="text"
                    placeholder="Filter position or fee..."
                    value={dashFeeSearch}
                    onChange={(e) => setDashFeeSearch(e.target.value)}
                    className="form-control"
                    style={{ fontSize: "0.8125rem", padding: "0.5rem 0.85rem" }}
                  />
                </div>
              </div>

              {/* Category Filter Buttons */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1.5rem" }}>
                {["All", ...new Set(EMPLOYER_FEE_SCHEDULE.map((s) => s.category))].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setDashFeeFilter(cat)}
                    style={{
                      padding: "0.35rem 0.75rem",
                      borderRadius: "20px",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      border: dashFeeFilter === cat ? "1px solid var(--navy-950)" : "1px solid var(--slate-300)",
                      background: dashFeeFilter === cat ? "var(--navy-950)" : "transparent",
                      color: dashFeeFilter === cat ? "#ffffff" : "var(--slate-700)",
                      cursor: "pointer",
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Fee Schedule Table */}
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.875rem" }}>
                  <thead>
                    <tr style={{ background: "var(--slate-100)", borderBottom: "2px solid var(--slate-200)", textAlign: "left" }}>
                      <th style={{ padding: "0.85rem 1rem", color: "var(--navy-950)", fontWeight: 800 }}>Professional / Position</th>
                      <th style={{ padding: "0.85rem 1rem", color: "var(--navy-950)", fontWeight: 800 }}>Sector Discipline</th>
                      <th style={{ padding: "0.85rem 1rem", color: "var(--navy-950)", fontWeight: 800 }}>Recruitment Fee per Person</th>
                      <th style={{ padding: "0.85rem 1rem", color: "var(--navy-950)", fontWeight: 800 }}>Pre-Screening Standard</th>
                      <th style={{ padding: "0.85rem 1rem", textAlign: "right" }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {EMPLOYER_FEE_SCHEDULE
                      .filter((s) => {
                        const matchesCat = dashFeeFilter === "All" || s.category === dashFeeFilter;
                        const matchesQ = s.position.toLowerCase().includes(dashFeeSearch.toLowerCase()) ||
                          s.description.toLowerCase().includes(dashFeeSearch.toLowerCase()) ||
                          s.fee.toLowerCase().includes(dashFeeSearch.toLowerCase());
                        return matchesCat && matchesQ;
                      })
                      .map((s, idx) => (
                        <tr
                          key={s.position}
                          style={{
                            borderBottom: "1px solid var(--slate-200)",
                            background: idx % 2 === 0 ? "#ffffff" : "var(--slate-50)",
                          }}
                        >
                          <td style={{ padding: "0.85rem 1rem", fontWeight: 700, color: "var(--navy-950)" }}>
                            {s.position}
                          </td>
                          <td style={{ padding: "0.85rem 1rem", color: "var(--slate-600)" }}>
                            <span className="badge badge-navy" style={{ fontSize: "0.6875rem" }}>
                              {s.category}
                            </span>
                          </td>
                          <td style={{ padding: "0.85rem 1rem" }}>
                            <strong style={{ color: "#b45309", fontSize: "0.95rem" }}>
                              {s.fee}
                            </strong>
                          </td>
                          <td style={{ padding: "0.85rem 1rem", color: "var(--slate-600)", fontSize: "0.8125rem" }}>
                            {s.description}
                          </td>
                          <td style={{ padding: "0.85rem 1rem", textAlign: "right" }}>
                            <button
                              onClick={() => {
                                setActiveTab("applicants");
                              }}
                              className="btn btn-gold btn-sm"
                              style={{ padding: "0.35rem 0.75rem", fontSize: "0.75rem" }}
                            >
                              Browse Talent
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

      </div>

      {/* ===== MODALS ===== */}

      {/* Candidate Profile Modal */}
      {selectedCandidateModal && (
        <div className="modal-overlay" onClick={() => setSelectedCandidateModal(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "720px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.25rem" }}>
              <div>
                <span className="badge badge-navy" style={{ marginBottom: "0.35rem" }}>{selectedCandidateModal.personal?.nationality}</span>
                <h2 style={{ fontSize: "1.6rem", fontWeight: 800, margin: 0 }}>{selectedCandidateModal.account?.fullName}</h2>
                <span style={{ color: "var(--slate-600)", fontSize: "0.875rem" }}>{selectedCandidateModal.professional?.profession}</span>
              </div>
              <button onClick={() => setSelectedCandidateModal(null)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--slate-400)" }}>
                <Icon name="x" size={24} />
              </button>
            </div>

            <div style={{ background: "var(--slate-50)", border: "1px solid var(--slate-200)", borderRadius: "10px", padding: "1.25rem", marginBottom: "1.5rem" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", fontSize: "0.875rem" }}>
                <div><strong>Education:</strong> {selectedCandidateModal.professional?.education}</div>
                <div><strong>Experience:</strong> {selectedCandidateModal.professional?.experience} Years</div>
                <div><strong>Field:</strong> {selectedCandidateModal.professional?.field}</div>
                <div><strong>Certifications:</strong> {selectedCandidateModal.professional?.certifications || "Verified"}</div>
                <div><strong>Skills:</strong> {selectedCandidateModal.professional?.skills}</div>
                <div><strong>Languages:</strong> {selectedCandidateModal.professional?.languages || "English (Fluent)"}</div>
              </div>
            </div>

            <div style={{ background: "rgba(207,168,78,0.08)", border: "1px solid rgba(207,168,78,0.3)", borderRadius: "8px", padding: "1rem", marginBottom: "1.5rem", fontSize: "0.8125rem" }}>
              <strong style={{ color: "var(--gold-700)" }}>Hiring Fee:</strong> A flat <strong>£{STAFFING_FEE}</strong> staffing fee applies to hire this candidate through OARL.
            </div>

            <div style={{ display: "flex", gap: "0.75rem" }}>
              <button onClick={() => { setInterviewModalCand(selectedCandidateModal); setSelectedCandidateModal(null); }} className="btn btn-navy w-full">
                Schedule Interview
              </button>
              <button
                onClick={() => { toggleCandidateHire(selectedCandidateModal.id); setSelectedCandidateModal(null); setActiveTab("payment"); }}
                className="btn btn-gold w-full"
              >
                Select to Hire — £{STAFFING_FEE}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Interview Modal */}
      {interviewModalCand && (
        <div className="modal-overlay" onClick={() => setInterviewModalCand(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.25rem" }}>
              <div>
                <span className="eyebrow" style={{ marginBottom: "0.25rem" }}>Employer Interview</span>
                <h3 style={{ fontSize: "1.4rem", fontWeight: 800 }}>Schedule: {interviewModalCand.account?.fullName}</h3>
              </div>
              <button onClick={() => setInterviewModalCand(null)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--slate-400)" }}>
                <Icon name="x" size={24} />
              </button>
            </div>
            <form onSubmit={handleScheduleInterview} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Interview Date *</label>
                  <input type="date" required value={interviewForm.date} onChange={(e) => setInterviewForm({ ...interviewForm, date: e.target.value })} className="form-control" />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Time (GMT) *</label>
                  <input type="text" required value={interviewForm.time} onChange={(e) => setInterviewForm({ ...interviewForm, time: e.target.value })} className="form-control" />
                </div>
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Panel Interviewers</label>
                <input type="text" required value={interviewForm.interviewers} onChange={(e) => setInterviewForm({ ...interviewForm, interviewers: e.target.value })} className="form-control" />
              </div>
              <button type="submit" className="btn btn-gold w-full" style={{ marginTop: "0.5rem" }}>
                Confirm & Dispatch Interview Invitation
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Send Offer Modal */}
      {offerModalCand && (
        <div className="modal-overlay" onClick={() => setOfferModalCand(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.25rem" }}>
              <div>
                <span className="eyebrow" style={{ color: "var(--emerald-600)", marginBottom: "0.25rem" }}>Employment Offer</span>
                <h3 style={{ fontSize: "1.4rem", fontWeight: 800 }}>Issue Offer to {offerModalCand.account?.fullName}</h3>
              </div>
              <button onClick={() => setOfferModalCand(null)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--slate-400)" }}>
                <Icon name="x" size={24} />
              </button>
            </div>
            <form onSubmit={handleSendOffer} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Job Title / Position *</label>
                <input type="text" required value={offerForm.position} onChange={(e) => setOfferForm({ ...offerForm, position: e.target.value })} className="form-control" />
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Annual Salary Package *</label>
                <input type="text" required value={offerForm.salary} onChange={(e) => setOfferForm({ ...offerForm, salary: e.target.value })} className="form-control" />
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Relocation & Visa Benefits</label>
                <textarea value={offerForm.benefits} onChange={(e) => setOfferForm({ ...offerForm, benefits: e.target.value })} className="form-control" rows="3" />
              </div>
              <button type="submit" className="btn btn-emerald w-full" style={{ marginTop: "0.5rem" }}>
                <Icon name="send" size={16} /> Dispatch Official Offer Letter
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
