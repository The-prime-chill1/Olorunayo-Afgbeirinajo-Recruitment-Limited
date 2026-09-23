import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { usePlatform } from "../../context/PlatformContext";
import { JOURNEY_STAGES, COUNTRIES, PROFESSIONAL_FIELDS, COMPANY_INFO } from "../../data";
import { Icon } from "../../components/Icons";
import ReceiptViewerModal from "../../components/ReceiptViewerModal";
import { isFirebaseConfigured } from "../../firebase/config";
import { clearAdminSession } from "../../components/ProtectedRoute";

export default function AdminDashboard() {
  const {
    currentCandidate,
    allCandidates,
    jobs,
    auditLogs,
    confirmCandidatePayment,
    rejectCandidatePayment,
    setCandidateStageDirect,
    advanceCandidateToNextStage,
    updateCandidateCvReview,
    scheduleCandidatePreInterview,
    recordCandidateAssessment,
    assignEmployerMatch,
    dispatchJobOffer,
    setDeploymentReady,
    setCurrentCandidate,
    sendAdminReply,
    clearAllChats,
    calculateProfileCompletion,
    setActiveRole,
  } = usePlatform();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("pipeline"); // pipeline | payments | chat | legal | jobs | destinations | audit
  const [selectedCand, setSelectedCand] = useState(allCandidates[0] || null);

  // Live Chat Support Desk state
  const [chatCandidateId, setChatCandidateId] = useState(allCandidates[0]?.id || "");
  const [adminReplyText, setAdminReplyText] = useState("");
  const [adminSenderName, setAdminSenderName] = useState("Pastor Olorunayo Oke (CEO / Admin)");
  const [chatSearch, setChatSearch] = useState("");

  // Auto-bind first candidate once registered
  React.useEffect(() => {
    if (!selectedCand && allCandidates.length > 0) {
      setSelectedCand(allCandidates[0]);
    }
  }, [allCandidates, selectedCand]);

  React.useEffect(() => {
    if (!chatCandidateId && allCandidates.length > 0) {
      setChatCandidateId(allCandidates[0].id);
    }
  }, [allCandidates, chatCandidateId]);

  // Filters for pipeline
  const [stageFilter, setStageFilter] = useState("All");
  const [fieldFilter, setFieldFilter] = useState("All");

  // Admin action modals
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [cvNotes, setCvNotes] = useState("CV restructured to UK NHS Band 5/6 standard. Emphasized clinical skills.");
  const [cvStatus, setCvStatus] = useState("Approved");

  const [interviewModalOpen, setInterviewModalOpen] = useState(false);
  const [interviewDate, setInterviewDate] = useState("2026-08-20");
  const [interviewTime, setInterviewTime] = useState("14:00 GMT");
  const [consultantName, setConsultantName] = useState("Sarah Jenkins (Senior Recruiter)");
  const [interviewNotes, setInterviewNotes] = useState("Candidate evaluated on clinical duty of candour and international motivation.");

  const [assessmentModalOpen, setAssessmentModalOpen] = useState(false);
  const [score, setScore] = useState(92);
  const [grade, setGrade] = useState("Distinction");

  const [matchModalOpen, setMatchModalOpen] = useState(false);
  const [selectedMatchJobId, setSelectedMatchJobId] = useState(jobs[0]?.id || "");

  const [offerModalOpen, setOfferModalOpen] = useState(false);
  const [offerSalary, setOfferSalary] = useState("£34,500 GBP");
  const [offerPosition, setOfferPosition] = useState("Band 5 Registered Nurse");

  const [overrideModalOpen, setOverrideModalOpen] = useState(false);
  const [overrideStage, setOverrideStage] = useState(JOURNEY_STAGES[0].name);
  const [overrideStatus, setOverrideStatus] = useState("Completed");

  // Payment Verification States
  const [paymentFilter, setPaymentFilter] = useState("All"); // All | Pending | Confirmed | Rejected
  const [receiptModalCandidate, setReceiptModalCandidate] = useState(null);
  const [rejectModalCandidate, setRejectModalCandidate] = useState(null);
  const [rejectReason, setRejectReason] = useState("Bank reference unverified on ledger. Please upload clearer bank transfer slip.");

  // Pipeline Filtered Candidates
  const filteredCandidates = allCandidates.filter((c) => {
    const matchesField = fieldFilter === "All" || c.professional?.field === fieldFilter;
    const matchesStage = stageFilter === "All" || Object.entries(c.journeyStatus || {}).some(([k, v]) => k === stageFilter && v !== "Not Started");
    return matchesField && matchesStage;
  });

  // Calculate High-level Executive KPI Metrics
  const totalPaidCandidates = allCandidates.filter((c) => c.payment?.status === "Successful" || c.journeyStatus?.["£300 Consultation Payment"] === "Completed").length;
  const totalRevenueGBP = totalPaidCandidates * 300;
  const totalOffersExtended = allCandidates.filter((c) => c.jobOffer).length;
  const totalDeployed = allCandidates.filter((c) => c.deployment).length;
  const totalUnreadChats = allCandidates.filter((c) => c.unreadForAdmin || (c.messages && c.messages.some(m => !m.isAdmin && !m.readByAdmin))).length;

  const exportCandidatesCSV = () => {
    const headers = ["Candidate ID", "Full Name", "Email", "Phone", "Discipline", "Target Countries", "Payment Status", "Payment Ref", "Current Stage", "Profile %"];
    const rows = allCandidates.map(c => {
      const isPaid = c.payment?.status === "Successful" || c.journeyStatus?.["£300 Consultation Payment"] === "Completed";
      return [
        `"${c.id || ""}"`,
        `"${c.account?.fullName || ""}"`,
        `"${c.account?.email || ""}"`,
        `"${c.account?.phone || ""}"`,
        `"${c.professional?.field || ""}"`,
        `"${(c.professional?.preferredCountries || []).join("; ")}"`,
        `"${isPaid ? "Paid & Verified" : c.payment?.status || "Unpaid"}"`,
        `"${c.payment?.reference || "N/A"}"`,
        `"${Object.entries(c.journeyStatus || {}).filter(([k,v]) => v === "Completed" || v === "Approved").length} of 12 Stages"`,
        `"${calculateProfileCompletion ? calculateProfileCompletion(c) : 80}%"`,
      ].join(",");
    });
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `OARL_Candidate_Registry_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div style={{ backgroundColor: "#060d19", color: "#ffffff", minHeight: "calc(100vh - 120px)", padding: "2.5rem 0" }}>
      <div className="container-fluid" style={{ paddingLeft: "2rem", paddingRight: "2rem" }}>
        
        {/* Admin Header */}
        <div style={{
          background: "linear-gradient(135deg, #0a1628 0%, #162c4d 100%)",
          border: "1px solid rgba(207, 168, 78, 0.3)",
          borderRadius: "16px",
          padding: "1.75rem 2.25rem",
          marginBottom: "2rem",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1.5rem",
        }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.35rem" }}>
              <span className="badge badge-gold">Super Admin & CRM Hub</span>
              <span style={{ fontSize: "0.75rem", color: "var(--slate-300)" }}>{COMPANY_INFO.name}</span>
            </div>
            <h1 style={{ fontSize: "1.85rem", fontWeight: 800, color: "#ffffff", margin: 0 }}>
              Recruitment CRM & Operations Dashboard
            </h1>
            <p style={{ color: "var(--slate-300)", fontSize: "0.875rem", margin: "0.2rem 0 0 0" }}>
              Executive oversight: Pastor Olorunayo Oke (CEO) · Audit logging enabled
            </p>
            {/* Firebase badge — hidden */}
            {/* isFirebaseConfigured badge removed for clean admin UI */}
          </div>

          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", alignItems: "center" }}>
            <button
              onClick={exportCandidatesCSV}
              className="btn btn-sm btn-gold"
              title="Download Candidate CSV Ledger"
            >
              <Icon name="download" size={14} /> Export CSV Registry
            </button>
            <Link to="/candidate/dashboard" onClick={() => setActiveRole("candidate")} className="btn btn-sm btn-outline-white">
              <Icon name="user" size={14} /> Candidate View
            </Link>
            <Link to="/employer/dashboard" onClick={() => setActiveRole("employer")} className="btn btn-sm btn-outline-white">
              <Icon name="building" size={14} /> Employer ATS
            </Link>

            {/* ── Sign Out ── */}
            <button
              onClick={() => {
                clearAdminSession();
                setActiveRole("candidate");
                navigate("/admin/login");
              }}
              style={{
                display: "inline-flex", alignItems: "center", gap: "0.45rem",
                background: "rgba(239,68,68,0.12)",
                border: "1px solid rgba(239,68,68,0.4)",
                color: "#fca5a5",
                borderRadius: "8px",
                padding: "0.375rem 1rem",
                fontSize: "0.8125rem",
                fontWeight: 700,
                cursor: "pointer",
                transition: "background 0.2s, border-color 0.2s",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(239,68,68,0.22)"; e.currentTarget.style.borderColor = "rgba(239,68,68,0.6)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(239,68,68,0.12)"; e.currentTarget.style.borderColor = "rgba(239,68,68,0.4)"; }}
              title="Sign out of Admin CRM"
            >
              <Icon name="logOut" size={14} />
              Sign Out
            </button>
          </div>
        </div>

        {/* Executive KPI Summary Cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "1rem",
          marginBottom: "2rem",
        }}>
          <div className="card card-dark" style={{ padding: "1.25rem" }}>
            <span style={{ fontSize: "0.75rem", color: "var(--slate-400)", textTransform: "uppercase", fontWeight: 700, display: "block" }}>
              Total Candidates
            </span>
            <strong style={{ fontSize: "1.6rem", color: "#ffffff", fontWeight: 800 }}>
              {allCandidates.length}
            </strong>
          </div>

          <div className="card card-dark" style={{ padding: "1.25rem", borderColor: "rgba(207, 168, 78, 0.4)" }}>
            <span style={{ fontSize: "0.75rem", color: "var(--gold-400)", textTransform: "uppercase", fontWeight: 700, display: "block" }}>
              Paid Candidates (£300)
            </span>
            <strong style={{ fontSize: "1.6rem", color: "var(--gold-400)", fontWeight: 800 }}>
              {totalPaidCandidates}
            </strong>
          </div>

          <div className="card card-dark" style={{ padding: "1.25rem", borderColor: "rgba(16, 185, 129, 0.4)" }}>
            <span style={{ fontSize: "0.75rem", color: "var(--emerald-500)", textTransform: "uppercase", fontWeight: 700, display: "block" }}>
              Revenue Ledger (£)
            </span>
            <strong style={{ fontSize: "1.6rem", color: "var(--emerald-500)", fontWeight: 800 }}>
              £{totalRevenueGBP.toLocaleString()} GBP
            </strong>
          </div>

          <div className="card card-dark" style={{ padding: "1.25rem" }}>
            <span style={{ fontSize: "0.75rem", color: "var(--slate-400)", textTransform: "uppercase", fontWeight: 700, display: "block" }}>
              Offers Dispatched
            </span>
            <strong style={{ fontSize: "1.6rem", color: "#ffffff", fontWeight: 800 }}>
              {totalOffersExtended}
            </strong>
          </div>

          <div className="card card-dark" style={{ padding: "1.25rem" }}>
            <span style={{ fontSize: "0.75rem", color: "var(--slate-400)", textTransform: "uppercase", fontWeight: 700, display: "block" }}>
              Deployments Active
            </span>
            <strong style={{ fontSize: "1.6rem", color: "var(--emerald-500)", fontWeight: 800 }}>
              {totalDeployed}
            </strong>
          </div>

          <div className="card card-dark" style={{ padding: "1.25rem" }}>
            <span style={{ fontSize: "0.75rem", color: "var(--slate-400)", textTransform: "uppercase", fontWeight: 700, display: "block" }}>
              Active Vacancies
            </span>
            <strong style={{ fontSize: "1.6rem", color: "#ffffff", fontWeight: 800 }}>
              {jobs.length}
            </strong>
          </div>
        </div>

        {/* Tab Navigation */}
        <div style={{
          display: "flex",
          borderBottom: "1px solid rgba(255, 255, 255, 0.12)",
          marginBottom: "2rem",
          gap: "0.5rem",
          overflowX: "auto",
        }}>
          {[
            { key: "pipeline", label: "Candidate 12-Stage Pipeline", icon: "users" },
            { key: "payments", label: "£300 Payments Ledger", icon: "creditCard" },
            { key: "chat", label: "Live Support Desk", icon: "messageSquare", badge: totalUnreadChats },
            { key: "legal", label: "Emergency Legal Desk", icon: "scale" },
            { key: "jobs", label: "Job Board Manager", icon: "briefcase" },
            { key: "destinations", label: "Destinations & Fields", icon: "globe" },
            { key: "audit", label: "Admin Compliance Audit Logs", icon: "shield" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.75rem 1.25rem",
                border: "none",
                background: "none",
                borderBottom: activeTab === tab.key ? "3px solid var(--gold-500)" : "3px solid transparent",
                color: activeTab === tab.key ? "var(--gold-400)" : "var(--slate-400)",
                fontWeight: activeTab === tab.key ? 700 : 500,
                fontSize: "0.875rem",
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              <Icon name={tab.icon} size={15} /> {tab.label}
              {Boolean(tab.badge && tab.badge > 0) && (
                <span style={{
                  background: "#ef4444",
                  color: "#ffffff",
                  fontSize: "0.6875rem",
                  fontWeight: 800,
                  padding: "0.15rem 0.5rem",
                  borderRadius: "9999px",
                  marginLeft: "0.2rem",
                }}>
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* =========================================================================
            TAB 1: CANDIDATE PIPELINE MANAGER
            ========================================================================= */}
        {activeTab === "pipeline" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "2rem" }}>
            
            {/* Left Candidate List */}
            <div className="card card-dark" style={{ padding: "1.5rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                <h3 style={{ fontSize: "1.1rem", fontWeight: 700, margin: 0, color: "#ffffff" }}>
                  Candidates in Pipeline ({filteredCandidates.length})
                </h3>
              </div>

              {/* Filters */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", marginBottom: "1rem" }}>
                <div>
                  <label style={{ fontSize: "0.6875rem", color: "var(--slate-400)", display: "block", marginBottom: "0.2rem" }}>Filter Field</label>
                  <select
                    value={fieldFilter}
                    onChange={(e) => setFieldFilter(e.target.value)}
                    className="form-control form-control-dark form-select"
                    style={{ fontSize: "0.75rem", padding: "0.4rem 0.6rem" }}
                  >
                    <option value="All">All Fields</option>
                    {PROFESSIONAL_FIELDS.map((f) => (
                      <option key={f.name} value={f.name}>{f.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: "0.6875rem", color: "var(--slate-400)", display: "block", marginBottom: "0.2rem" }}>Filter Stage</label>
                  <select
                    value={stageFilter}
                    onChange={(e) => setStageFilter(e.target.value)}
                    className="form-control form-control-dark form-select"
                    style={{ fontSize: "0.75rem", padding: "0.4rem 0.6rem" }}
                  >
                    <option value="All">All Stages</option>
                    {JOURNEY_STAGES.map((s) => (
                      <option key={s.name} value={s.name}>{s.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Candidates Table List */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", maxHeight: "560px", overflowY: "auto" }}>
                {filteredCandidates.length === 0 ? (
                  <div style={{ textAlign: "center", padding: "3rem 1rem", color: "var(--slate-400)" }}>
                    <Icon name="users" size={32} color="var(--slate-500)" style={{ margin: "0 auto 0.75rem", display: "block" }} />
                    <strong style={{ display: "block", color: "#ffffff", marginBottom: "0.35rem", fontSize: "0.95rem" }}>No Candidates in Pipeline</strong>
                    <p style={{ fontSize: "0.8rem", margin: 0, color: "var(--slate-400)", lineHeight: 1.5 }}>
                      Mock candidate accounts have been cleared. New applicants will appear here immediately upon registration.
                    </p>
                  </div>
                ) : (
                  filteredCandidates.map((cand) => (
                    <div
                      key={cand.id || cand.account?.fullName}
                      onClick={() => { setSelectedCand(cand); setCurrentCandidate(cand); }}
                      style={{
                        padding: "0.875rem",
                        borderRadius: "8px",
                        background: selectedCand?.account?.fullName === cand.account?.fullName ? "rgba(207, 168, 78, 0.15)" : "rgba(255, 255, 255, 0.04)",
                        border: "1px solid " + (selectedCand?.account?.fullName === cand.account?.fullName ? "var(--gold-500)" : "rgba(255, 255, 255, 0.08)"),
                        cursor: "pointer",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.25rem" }}>
                        <strong style={{ color: "#ffffff", fontSize: "0.9375rem" }}>
                          {cand.account?.fullName}
                        </strong>
                        <span className="badge badge-gold" style={{ fontSize: "0.6875rem" }}>
                          {cand.payment?.status === "Successful" ? "£300 Paid" : "Unpaid"}
                        </span>
                      </div>

                      <span style={{ fontSize: "0.8125rem", color: "var(--slate-300)", display: "block" }}>
                        {cand.professional?.profession} · {cand.personal?.nationality}
                      </span>

                      <span style={{ fontSize: "0.75rem", color: "var(--gold-400)", display: "block", marginTop: "0.25rem" }}>
                        Stage: {Object.entries(cand.journeyStatus || {}).find(([_, v]) => v === "Action Required" || v === "In Review" || v === "Scheduled")?.[0] || "Registration"}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Right Candidate Deep Management Workspace */}
            {selectedCand ? (
              <div className="card card-dark" style={{ padding: "2rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.5rem" }}>
                  <div>
                    <span className="badge badge-navy" style={{ marginBottom: "0.35rem" }}>{selectedCand.professional?.field}</span>
                    <h2 style={{ fontSize: "1.6rem", fontWeight: 800, color: "#ffffff", margin: 0 }}>
                      {selectedCand.account?.fullName}
                    </h2>
                    <span style={{ color: "var(--slate-300)", fontSize: "0.875rem" }}>
                      Email: {selectedCand.account?.email} · Phone: {selectedCand.account?.phone}
                    </span>
                  </div>

                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <button
                      onClick={() => advanceCandidateToNextStage(selectedCand.id)}
                      className="btn btn-sm btn-gold"
                    >
                      <Icon name="arrowRight" size={14} /> 1-Click Advance Stage
                    </button>
                    <button
                      onClick={() => setOverrideModalOpen(true)}
                      className="btn btn-sm btn-outline-white"
                    >
                      Stage Override
                    </button>
                  </div>
                </div>

                {/* Candidate 12-Stage Matrix Grid */}
                <div style={{ marginBottom: "2rem" }}>
                  <h4 style={{ fontSize: "0.9375rem", fontWeight: 700, color: "var(--gold-400)", marginBottom: "0.75rem", textTransform: "uppercase" }}>
                    Candidate 12-Stage Matrix:
                  </h4>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "0.5rem" }}>
                    {JOURNEY_STAGES.map((st) => {
                      const status = selectedCand.journeyStatus?.[st.name] || "Not Started";
                      return (
                        <div key={st.id} style={{ padding: "0.5rem 0.75rem", background: "rgba(255, 255, 255, 0.04)", borderRadius: "6px", border: "1px solid rgba(255, 255, 255, 0.06)", fontSize: "0.75rem" }}>
                          <span style={{ color: "var(--slate-400)", display: "block" }}>{st.id}. {st.name}</span>
                          <strong style={{ color: status === "Completed" || status === "Approved" ? "var(--emerald-500)" : status === "Action Required" ? "#fca5a5" : "var(--gold-400)" }}>
                            {status}
                          </strong>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Recruiter Action Dispatchers */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", paddingTop: "1.25rem", borderTop: "1px solid rgba(255, 255, 255, 0.1)" }}>
                  <button onClick={() => setCvModalOpen(true)} className="btn btn-sm btn-navy" style={{ border: "1px solid rgba(255,255,255,0.2)" }}>
                    <Icon name="fileText" size={14} /> Update CV Enhancement
                  </button>

                  <button onClick={() => setInterviewModalOpen(true)} className="btn btn-sm btn-navy" style={{ border: "1px solid rgba(255,255,255,0.2)" }}>
                    <Icon name="video" size={14} /> Schedule Pre-Interview
                  </button>

                  <button onClick={() => setAssessmentModalOpen(true)} className="btn btn-sm btn-navy" style={{ border: "1px solid rgba(255,255,255,0.2)" }}>
                    <Icon name="checkCircle" size={14} /> Record Assessment Score
                  </button>

                  <button onClick={() => setMatchModalOpen(true)} className="btn btn-sm btn-gold">
                    <Icon name="briefcase" size={14} /> Assign Employer Match
                  </button>

                  <button onClick={() => setOfferModalOpen(true)} className="btn btn-sm btn-emerald">
                    <Icon name="award" size={14} /> Dispatch Job Offer
                  </button>

                  <button onClick={() => setDeploymentReady({ destination: "United Kingdom", employer: selectedCand?.matchedJob?.employer || selectedCand?.employerInterview?.employer || "Sponsoring Employer" })} className="btn btn-sm btn-outline-white">
                    <Icon name="plane" size={14} /> Mark Deployment Ready
                  </button>
                </div>

              </div>
            ) : (
              <div className="card card-dark" style={{ padding: "3.5rem 2rem", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: "rgba(207, 168, 78, 0.12)", border: "1px solid rgba(207, 168, 78, 0.3)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.25rem" }}>
                  <Icon name="users" size={32} color="var(--gold-400)" />
                </div>
                <h3 style={{ fontSize: "1.35rem", fontWeight: 800, color: "#ffffff", marginBottom: "0.5rem" }}>
                  Candidate Management Desk Ready
                </h3>
                <p style={{ color: "var(--slate-400)", maxWidth: "440px", fontSize: "0.875rem", lineHeight: 1.6, margin: "0 auto 1.5rem auto" }}>
                  All mock and demo candidate profiles have been swept for platform launch. When real applicants register on the portal, select them from the pipeline to manage their 12-stage journey, schedule interviews, and issue offers.
                </p>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.5rem 1rem", borderRadius: "20px", background: "rgba(16, 185, 129, 0.1)", border: "1px solid rgba(16, 185, 129, 0.3)", color: "var(--emerald-400)", fontSize: "0.8rem", fontWeight: 600 }}>
                  <Icon name="checkCircle" size={14} /> Production Mode Active · Live Firestore Syncing
                </div>
              </div>
            )}

          </div>
        )}

        {/* =========================================================================
            TAB 2: £300 PAYMENTS & RECEIPT VERIFICATION DESK
            ========================================================================= */}
        {activeTab === "payments" && (
          <div className="card card-dark" style={{ padding: "2rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem", marginBottom: "1.5rem" }}>
              <div>
                <h3 style={{ fontSize: "1.35rem", fontWeight: 800, color: "#ffffff", marginBottom: "0.35rem" }}>
                  £300 Bank Transfer & Receipt Verification Desk
                </h3>
                <p style={{ color: "var(--slate-400)", fontSize: "0.875rem", margin: 0 }}>
                  Review candidate bank transfer slips, audit against official ledger, and confirm payments to unlock CV Enhancement.
                </p>
              </div>

              {/* Status Filter Buttons */}
              <div style={{ display: "flex", gap: "0.5rem" }}>
                {["All", "Pending Verification", "Successful", "Rejected"].map((st) => (
                  <button
                    key={st}
                    onClick={() => setPaymentFilter(st)}
                    style={{
                      padding: "0.45rem 0.85rem",
                      borderRadius: "6px",
                      border: "1px solid " + (paymentFilter === st ? "var(--gold-500)" : "rgba(255,255,255,0.1)"),
                      background: paymentFilter === st ? "rgba(207, 168, 78, 0.2)" : "rgba(255,255,255,0.03)",
                      color: paymentFilter === st ? "var(--gold-400)" : "var(--slate-300)",
                      fontSize: "0.78125rem",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Verification Queue List */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {allCandidates
                .filter((c) => {
                  if (!c.payment) return false;
                  if (paymentFilter === "All") return true;
                  return c.payment.status === paymentFilter;
                })
                .map((cand) => {
                  const p = cand.payment || {};
                  const isVerified = p.status === "Successful";
                  const isPendingVerif = p.status === "Pending Verification";
                  const isRej = p.status === "Rejected";

                  return (
                    <div
                      key={p.id || cand.id}
                      style={{
                        padding: "1.5rem",
                        background: isPendingVerif ? "rgba(207, 168, 78, 0.08)" : "rgba(255, 255, 255, 0.03)",
                        border: "1px solid " + (isPendingVerif ? "rgba(207, 168, 78, 0.3)" : "rgba(255, 255, 255, 0.08)"),
                        borderRadius: "12px",
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                        gap: "1.5rem",
                        alignItems: "center",
                      }}
                    >
                      {/* Column 1: Candidate & Amount Info */}
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.35rem" }}>
                          <strong style={{ color: "#ffffff", fontSize: "1.1rem" }}>
                            {cand.account?.fullName}
                          </strong>
                          <span className="badge badge-navy" style={{ fontSize: "0.7rem" }}>
                            {cand.professional?.field}
                          </span>
                        </div>

                        <span style={{ fontSize: "0.8125rem", color: "var(--slate-300)", display: "block" }}>
                          Candidate ID: <code style={{ color: "var(--gold-400)" }}>{cand.id}</code> · {cand.account?.email}
                        </span>

                        <div style={{ marginTop: "0.75rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
                          <span style={{ fontSize: "1.25rem", fontWeight: 800, color: "var(--emerald-400)" }}>
                            £300.00 GBP
                          </span>
                          <span
                            className={
                              isVerified
                                ? "badge badge-emerald"
                                : isPendingVerif
                                ? "badge badge-gold"
                                : "badge badge-ruby"
                            }
                          >
                            {p.status || "Pending"}
                          </span>
                        </div>
                      </div>

                      {/* Column 2: Bank Transfer Details */}
                      <div style={{ fontSize: "0.8125rem", color: "var(--slate-300)", background: "rgba(0,0,0,0.25)", padding: "1rem", borderRadius: "8px" }}>
                        <div style={{ marginBottom: "0.35rem" }}>
                          <span style={{ color: "var(--slate-400)" }}>Transaction Ref: </span>
                          <strong style={{ color: "#ffffff", fontFamily: "var(--font-mono)" }}>{p.reference || "N/A"}</strong>
                        </div>
                        <div style={{ marginBottom: "0.35rem" }}>
                          <span style={{ color: "var(--slate-400)" }}>Sender Name: </span>
                          <span>{p.senderName || cand.account?.fullName}</span>
                        </div>
                        <div style={{ marginBottom: "0.35rem" }}>
                          <span style={{ color: "var(--slate-400)" }}>Sender Bank: </span>
                          <span>{p.senderBank || "Direct Wire / Transfer"}</span>
                        </div>
                        <div>
                          <span style={{ color: "var(--slate-400)" }}>Beneficiary Account: </span>
                          <span>{p.accountType || "Barclays Bank UK (£300 Account)"}</span>
                        </div>
                      </div>

                      {/* Column 3: Receipt Document & Admin Action Buttons */}
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", justifyContent: "center" }}>
                        {/* View Receipt Button */}
                        <button
                          type="button"
                          onClick={() => setReceiptModalCandidate(cand)}
                          className="btn btn-outline-white btn-sm"
                          style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.4rem" }}
                        >
                          <Icon name="fileText" size={14} color="var(--gold-400)" />
                          <span>View Uploaded Receipt ({p.receiptFileName || "receipt.pdf"})</span>
                        </button>

                        {/* Confirmation Actions */}
                        {isPendingVerif && (
                          <div style={{ display: "flex", gap: "0.5rem" }}>
                            <button
                              type="button"
                              onClick={() => confirmCandidatePayment(cand.id)}
                              className="btn btn-emerald btn-sm"
                              style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "0.35rem" }}
                            >
                              <Icon name="checkCircle" size={14} /> Confirm & Unlock Stage 05
                            </button>
                            <button
                              type="button"
                              onClick={() => setRejectModalCandidate(cand)}
                              className="btn btn-ruby btn-sm"
                              style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
                              title="Reject Receipt"
                            >
                              <Icon name="x" size={14} />
                            </button>
                          </div>
                        )}

                        {isVerified && (
                          <div style={{ fontSize: "0.75rem", color: "var(--emerald-400)", display: "flex", alignItems: "center", gap: "0.35rem" }}>
                            <Icon name="checkCircle" size={14} /> Confirmed by Admin · Unlocked CV Enhancement
                          </div>
                        )}

                        {isRej && (
                          <div style={{ display: "flex", gap: "0.5rem" }}>
                            <span style={{ fontSize: "0.75rem", color: "var(--ruby-400)", flex: 1 }}>
                              Rejected: {p.rejectionReason}
                            </span>
                            <button
                              type="button"
                              onClick={() => confirmCandidatePayment(cand.id)}
                              className="btn btn-emerald btn-sm"
                            >
                              Re-verify & Approve
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

              {allCandidates.filter(c => c.payment).length === 0 && (
                <div style={{ textAlign: "center", padding: "3rem 0", color: "var(--slate-400)" }}>
                  <Icon name="creditCard" size={40} style={{ margin: "0 auto 0.75rem auto", opacity: 0.5 }} />
                  <p>No candidate payment receipts submitted yet.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB: LIVE SUPPORT DESK (REAL-TIME CANDIDATE CHAT CONSOLE)
            ========================================================================= */}
        {activeTab === "chat" && (() => {
          const filteredChatList = allCandidates.filter((c) => {
            const name = c.account?.fullName?.toLowerCase() || "";
            const id = c.id?.toLowerCase() || "";
            const field = c.professional?.field?.toLowerCase() || "";
            const q = chatSearch.toLowerCase();
            return name.includes(q) || id.includes(q) || field.includes(q);
          });

          // Sort conversations with newest messages at the top
          const sortedChatList = [...filteredChatList].sort((a, b) => {
            const aLast = a.messages && a.messages.length > 0 ? new Date(a.messages[a.messages.length - 1].timestamp || 0) : new Date(0);
            const bLast = b.messages && b.messages.length > 0 ? new Date(b.messages[b.messages.length - 1].timestamp || 0) : new Date(0);
            return bLast - aLast;
          });

          const currentChatCand = allCandidates.find((c) => c.id === chatCandidateId) || sortedChatList[0] || allCandidates[0];
          const candMessages = currentChatCand?.messages || [];

          const handleSendAdminMessage = (e) => {
            if (e) e.preventDefault();
            if (!adminReplyText.trim() || !currentChatCand) return;
            sendAdminReply(currentChatCand.id, adminReplyText, adminSenderName);
            setAdminReplyText("");
          };

          const handleQuickReply = (text) => {
            if (!currentChatCand) return;
            sendAdminReply(currentChatCand.id, text, adminSenderName);
          };

          return (
            <div style={{
              display: "grid",
              gridTemplateColumns: "340px 1fr",
              gap: "1.5rem",
              minHeight: "680px",
              background: "#081324",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "16px",
              overflow: "hidden",
            }}>
              {/* Left Column: Candidate Chat Conversations Roster */}
              <div style={{
                background: "rgba(10, 20, 38, 0.95)",
                borderRight: "1px solid rgba(255, 255, 255, 0.08)",
                display: "flex",
                flexDirection: "column",
              }}>
                {/* Search Bar & Stats */}
                <div style={{ padding: "1.25rem", borderBottom: "1px solid rgba(255, 255, 255, 0.08)" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.75rem" }}>
                    <h3 style={{ fontSize: "1.05rem", fontWeight: 800, color: "#ffffff", margin: 0 }}>
                      Candidate Chats
                    </h3>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <span className="badge badge-emerald" style={{ fontSize: "0.7rem" }}>
                        {allCandidates.length} Active
                      </span>
                    </div>
                  </div>
                  <input
                    type="text"
                    placeholder="Search candidate name or ID..."
                    value={chatSearch}
                    onChange={(e) => setChatSearch(e.target.value)}
                    className="form-control form-control-dark"
                    style={{ fontSize: "0.8125rem", padding: "0.55rem 0.85rem" }}
                  />
                </div>

                {/* Candidate List */}
                <div style={{ flex: 1, overflowY: "auto", padding: "0.5rem" }}>
                  {sortedChatList.length === 0 ? (
                    <div style={{ textAlign: "center", padding: "3rem 1rem", color: "var(--slate-400)" }}>
                      <Icon name="messageSquare" size={28} color="var(--slate-500)" style={{ margin: "0 auto 0.5rem", display: "block" }} />
                      <strong style={{ display: "block", color: "#ffffff", fontSize: "0.875rem", marginBottom: "0.25rem" }}>No Active Chat Threads</strong>
                      <span style={{ fontSize: "0.75rem", color: "var(--slate-400)", lineHeight: 1.4, display: "block" }}>
                        Inquiries sent by candidates or online visitors will appear here instantly.
                      </span>
                    </div>
                  ) : (
                    sortedChatList.map((cand) => {
                      const isSelected = cand.id === currentChatCand?.id;
                      const isPaid = cand.payment?.status === "Successful" || cand.journeyStatus?.["£300 Consultation Payment"] === "Completed";
                      const lastMsg = cand.messages && cand.messages.length > 0 ? cand.messages[cand.messages.length - 1] : null;

                      return (
                        <div
                          key={cand.id}
                          onClick={() => setChatCandidateId(cand.id)}
                          style={{
                            padding: "0.85rem 1rem",
                            borderRadius: "10px",
                            marginBottom: "0.4rem",
                            cursor: "pointer",
                            background: isSelected ? "rgba(34, 197, 94, 0.15)" : "rgba(255, 255, 255, 0.02)",
                            border: isSelected ? "1px solid rgba(34, 197, 94, 0.4)" : "1px solid transparent",
                            transition: "all 0.15s ease",
                          }}
                        >
                          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.25rem" }}>
                            <strong style={{ color: isSelected ? "#4ade80" : "#ffffff", fontSize: "0.875rem" }}>
                              {cand.account?.fullName || "Candidate"}
                            </strong>
                            <span style={{ fontSize: "0.6875rem", color: "#64748b" }}>
                              {cand.id}
                            </span>
                          </div>

                          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", marginBottom: "0.35rem" }}>
                            <span style={{ fontSize: "0.75rem", color: "#94a3b8" }}>
                              {cand.professional?.field || "General"}
                            </span>
                            <span className={isPaid ? "badge badge-emerald" : "badge badge-gold"} style={{ fontSize: "0.625rem", padding: "0.15rem 0.4rem" }}>
                              {isPaid ? "£300 Verified" : "Unpaid"}
                            </span>
                          </div>

                          {lastMsg ? (
                            <div style={{
                              fontSize: "0.75rem",
                              color: "#cbd5e1",
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}>
                              <span style={{ color: lastMsg.isAdmin ? "#38bdf8" : "#22c55e", fontWeight: 600 }}>
                                {lastMsg.isAdmin ? "Admin: " : "Candidate: "}
                              </span>
                              {lastMsg.text}
                            </div>
                          ) : (
                            <div style={{ fontSize: "0.72rem", color: "#64748b", fontStyle: "italic" }}>
                              No messages yet. Click to initiate reply.
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Right Column: Live Conversation & Admin Reply Stream */}
              <div style={{ display: "flex", flexDirection: "column", background: "#060d19" }}>
                {currentChatCand ? (
                  <>
                    {/* Active Candidate Header */}
                <div style={{
                  padding: "1.25rem 1.5rem",
                  background: "linear-gradient(135deg, #0a1628 0%, #162c4d 100%)",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "1rem",
                }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.25rem" }}>
                      <h3 style={{ color: "#ffffff", fontSize: "1.2rem", fontWeight: 800, margin: 0 }}>
                        {currentChatCand?.account?.fullName || "Candidate"}
                      </h3>
                      <span className="badge badge-gold" style={{ fontSize: "0.75rem" }}>
                        ID: {currentChatCand?.id}
                      </span>
                      <span className={
                        currentChatCand?.payment?.status === "Successful" || currentChatCand?.journeyStatus?.["£300 Consultation Payment"] === "Completed"
                          ? "badge badge-emerald"
                          : "badge badge-gold"
                      } style={{ fontSize: "0.75rem" }}>
                        {currentChatCand?.payment?.status === "Successful" || currentChatCand?.journeyStatus?.["£300 Consultation Payment"] === "Completed"
                          ? "£300 Fee Verified"
                          : "Fee Pending / In Review"}
                      </span>
                    </div>
                    <div style={{ fontSize: "0.8125rem", color: "#94a3b8" }}>
                      {currentChatCand?.account?.email} · Field: {currentChatCand?.professional?.field || "Healthcare"} · Target: {currentChatCand?.professional?.preferredCountries?.join(", ") || "Global"}
                    </div>
                  </div>

                  {/* Fast Action Shortcuts */}
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <button
                      type="button"
                      onClick={() => { setSelectedCand(currentChatCand); setActiveTab("pipeline"); }}
                      className="btn btn-outline-white btn-sm"
                      style={{ fontSize: "0.75rem" }}
                    >
                      <Icon name="users" size={13} /> View in Pipeline
                    </button>
                    {currentChatCand?.payment?.status !== "Successful" && currentChatCand?.journeyStatus?.["£300 Consultation Payment"] !== "Completed" && (
                      <button
                        type="button"
                        onClick={() => confirmCandidatePayment(currentChatCand.id)}
                        className="btn btn-emerald btn-sm"
                        style={{ fontSize: "0.75rem" }}
                      >
                        <Icon name="checkCircle" size={13} /> Approve £300 Payment
                      </button>
                    )}
                  </div>
                </div>

                {/* Messages Stream */}
                <div style={{
                  flex: 1,
                  padding: "1.5rem",
                  overflowY: "auto",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                  background: "radial-gradient(ellipse at center, rgba(16, 36, 68, 0.35) 0%, rgba(6, 13, 25, 0.95) 100%)",
                }}>
                  {candMessages.length === 0 ? (
                    <div style={{ textAlign: "center", padding: "3rem 1rem", color: "#64748b" }}>
                      <Icon name="messageSquare" size={36} style={{ margin: "0 auto 0.75rem auto", opacity: 0.4 }} />
                      <h4 style={{ color: "#94a3b8", fontSize: "1rem", marginBottom: "0.25rem" }}>No Message History with this Candidate</h4>
                      <p style={{ fontSize: "0.8125rem", margin: 0 }}>You can send an introductory message or notify them regarding their CV / payment status below.</p>
                    </div>
                  ) : (
                    candMessages.map((msg) => {
                      const isFromAdmin = msg.isAdmin;
                      return (
                        <div
                          key={msg.id}
                          style={{
                            alignSelf: isFromAdmin ? "flex-end" : "flex-start",
                            maxWidth: "75%",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: isFromAdmin ? "flex-end" : "flex-start",
                          }}
                        >
                          <div style={{
                            background: isFromAdmin
                              ? "linear-gradient(135deg, #10b981 0%, #059669 100%)"
                              : "rgba(30, 58, 99, 0.85)",
                            color: "#ffffff",
                            padding: "0.85rem 1.15rem",
                            borderRadius: isFromAdmin ? "16px 16px 2px 16px" : "16px 16px 16px 2px",
                            fontSize: "0.875rem",
                            lineHeight: 1.5,
                            boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
                            border: isFromAdmin ? "1px solid rgba(255,255,255,0.2)" : "1px solid rgba(255,255,255,0.08)",
                          }}>
                            {msg.text}
                          </div>
                          <span style={{ fontSize: "0.6875rem", color: "#64748b", marginTop: "0.3rem", display: "flex", alignItems: "center", gap: "0.35rem" }}>
                            <strong style={{ color: isFromAdmin ? "#34d399" : "#94a3b8" }}>{msg.sender}</strong> · {msg.time}
                          </span>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Fast Preset Templates */}
                <div style={{
                  padding: "0.75rem 1.25rem",
                  background: "rgba(10, 20, 38, 0.9)",
                  borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  overflowX: "auto",
                }}>
                  <span style={{ fontSize: "0.7rem", color: "var(--gold-400)", fontWeight: 700, textTransform: "uppercase", whiteSpace: "nowrap" }}>
                    Quick Presets:
                  </span>
                  {[
                    "Payment Verified: Your £300 consultation fee is confirmed. Stage 05 (CV Enhancement) is unlocked.",
                    "Receipt Clarification: Please re-upload a clear transfer screenshot showing the transaction reference.",
                    "CV Restructuring: Your international CV is currently being optimized for UK/European standards.",
                    "Interview Scheduled: Your pre-interview session with our senior consultant has been scheduled.",
                  ].map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleQuickReply(preset)}
                      className="btn btn-sm"
                      style={{
                        background: "rgba(255, 255, 255, 0.05)",
                        border: "1px solid rgba(255, 255, 255, 0.12)",
                        color: "#cbd5e1",
                        fontSize: "0.72rem",
                        padding: "0.3rem 0.65rem",
                        whiteSpace: "nowrap",
                        borderRadius: "6px",
                      }}
                    >
                      {preset.split(":")[0]}
                    </button>
                  ))}
                </div>

                {/* Admin Reply Form */}
                <form onSubmit={handleSendAdminMessage} style={{
                  padding: "1rem 1.25rem",
                  background: "rgba(8, 16, 32, 0.98)",
                  borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.75rem",
                }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <span style={{ fontSize: "0.75rem", color: "#94a3b8" }}>Replying as:</span>
                      <select
                        value={adminSenderName}
                        onChange={(e) => setAdminSenderName(e.target.value)}
                        className="form-control form-control-dark form-select"
                        style={{ fontSize: "0.75rem", padding: "0.25rem 0.5rem", height: "auto" }}
                      >
                        <option>Pastor Olorunayo Oke (CEO / Admin)</option>
                        <option>Sarah Jenkins (Senior Recruitment Specialist)</option>
                        <option>OARL Admissions & Finance Desk</option>
                      </select>
                    </div>
                    <span style={{ fontSize: "0.7rem", color: "#22c55e" }}>
                      Real-time live sync active
                    </span>
                  </div>

                  <div style={{ display: "flex", gap: "0.75rem" }}>
                    <textarea
                      rows="2"
                      placeholder={`Type reply to ${currentChatCand?.account?.fullName || "candidate"}...`}
                      value={adminReplyText}
                      onChange={(e) => setAdminReplyText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          handleSendAdminMessage();
                        }
                      }}
                      className="form-control form-control-dark"
                      style={{ flex: 1, resize: "none", fontSize: "0.875rem", padding: "0.75rem 1rem" }}
                    />
                    <button
                      type="submit"
                      className="btn btn-emerald"
                      style={{ padding: "0 1.5rem", fontWeight: 700, display: "flex", alignItems: "center", gap: "0.4rem" }}
                    >
                      <Icon name="mail" size={16} />
                      <span>Send Reply</span>
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "4rem 2rem", color: "var(--slate-400)" }}>
                <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: "rgba(34, 197, 94, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1rem" }}>
                  <Icon name="messageSquare" size={32} color="#4ade80" />
                </div>
                <h3 style={{ color: "#ffffff", fontSize: "1.25rem", fontWeight: 700, marginBottom: "0.5rem" }}>Live Support Desk Connected</h3>
                <p style={{ maxWidth: "420px", textAlign: "center", fontSize: "0.875rem", lineHeight: 1.6, margin: 0 }}>
                  Real-time support channel is live and monitoring. Inquiries from candidates and visitors across the portal will be routed directly to this console.
                </p>
              </div>
            )}
          </div>
        </div>
          );
        })()}

        {/* =========================================================================
            TAB 3: EMERGENCY LEGAL & IMMIGRATION DESK
            ========================================================================= */}
        {activeTab === "legal" && (
          <div className="card card-dark" style={{ padding: "2rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem", marginBottom: "1.5rem" }}>
              <div>
                <h3 style={{ fontSize: "1.35rem", fontWeight: 800, color: "#ffffff", marginBottom: "0.35rem" }}>
                  Emergency Legal & Immigration Case Registry
                </h3>
                <p style={{ color: "var(--slate-400)", fontSize: "0.875rem", margin: 0 }}>
                  Escalation tickets for immigration disputes, document rectification, and regulated lawyer assignments.
                </p>
              </div>
              <span className="badge badge-ruby" style={{ fontSize: "0.8rem", padding: "0.45rem 0.85rem" }}>
                {allCandidates.reduce((acc, c) => acc + (c.legalCases?.length || 0), 0)} Active Cases
              </span>
            </div>

            {(() => {
              const liveLegalCases = allCandidates.flatMap((c) =>
                (c.legalCases || []).map((lc) => ({
                  id: lc.id || `LEG-${Math.floor(10000 + Math.random() * 90000)}`,
                  urgency: lc.urgency || "Standard",
                  title: lc.title || lc.category || "Legal / Immigration Case",
                  candidate: c.account?.fullName || "Candidate",
                  detail: lc.description || "Escalated case awaiting legal counsel review.",
                  lawyer: "Regulated Immigration Counsel",
                  status: lc.status || "In Review",
                  opened: lc.submittedAt || new Date().toISOString().split("T")[0],
                }))
              );

              return (
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  {liveLegalCases.length === 0 ? (
                    <div style={{ textAlign: "center", padding: "3.5rem 1rem", color: "var(--slate-400)", background: "rgba(255,255,255,0.02)", borderRadius: "8px", border: "1px dashed rgba(255,255,255,0.1)" }}>
                      <Icon name="scale" size={36} color="var(--slate-500)" style={{ margin: "0 auto 0.75rem", display: "block" }} />
                      <strong style={{ display: "block", color: "#ffffff", marginBottom: "0.35rem", fontSize: "1rem" }}>No Active Legal Escalations</strong>
                      <p style={{ fontSize: "0.85rem", margin: 0, color: "var(--slate-400)", maxWidth: "460px", marginInline: "auto", lineHeight: 1.5 }}>
                        All test legal matters have been cleared for platform launch. When candidates or employers submit visa appeals or legal escalation requests, they will appear here for counsel assignment.
                      </p>
                    </div>
                  ) : (
                    liveLegalCases.map((ticket) => (
                      <div
                        key={ticket.id}
                        style={{
                          padding: "1.5rem",
                          background: ticket.urgency === "Urgent" ? "rgba(239, 68, 68, 0.06)" : ticket.urgency === "High" ? "rgba(249, 115, 22, 0.06)" : "rgba(255, 255, 255, 0.04)",
                          border: "1px solid " + (ticket.urgency === "Urgent" ? "rgba(239, 68, 68, 0.3)" : ticket.urgency === "High" ? "rgba(249, 115, 22, 0.25)" : "rgba(255, 255, 255, 0.08)"),
                          borderRadius: "12px",
                        }}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.75rem", flexWrap: "wrap", gap: "0.5rem" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                            <span
                              className={ticket.urgency === "Urgent" ? "badge badge-ruby" : ticket.urgency === "High" ? "badge badge-gold" : "badge badge-navy"}
                              style={{ fontSize: "0.7rem" }}
                            >
                              {ticket.id} · {ticket.urgency}
                            </span>
                            <strong style={{ color: "#ffffff", fontSize: "1rem" }}>{ticket.title}</strong>
                          </div>
                          <span
                            style={{
                              fontSize: "0.75rem",
                              fontWeight: 700,
                              padding: "0.25rem 0.65rem",
                              borderRadius: "20px",
                              background: ticket.status === "In Review" ? "rgba(207,168,78,0.15)" : ticket.status === "Appeal Submitted" ? "rgba(16,185,129,0.15)" : "rgba(100,116,139,0.2)",
                              color: ticket.status === "In Review" ? "var(--gold-400)" : ticket.status === "Appeal Submitted" ? "var(--emerald-400)" : "var(--slate-300)",
                              border: "1px solid " + (ticket.status === "In Review" ? "rgba(207,168,78,0.3)" : ticket.status === "Appeal Submitted" ? "rgba(16,185,129,0.3)" : "rgba(255,255,255,0.1)"),
                            }}
                          >
                            {ticket.status}
                          </span>
                        </div>

                        <p style={{ fontSize: "0.875rem", color: "var(--slate-300)", margin: "0 0 0.75rem 0" }}>{ticket.detail}</p>

                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.75rem", color: "var(--slate-400)", flexWrap: "wrap", gap: "0.5rem" }}>
                          <span><Icon name="user" size={12} /> Candidate: <strong style={{ color: "#ffffff" }}>{ticket.candidate}</strong></span>
                          <span><Icon name="scale" size={12} /> {ticket.lawyer}</span>
                          <span>Opened: {ticket.opened}</span>
                          <div style={{ display: "flex", gap: "0.5rem" }}>
                            <button className="btn btn-sm btn-outline-white" style={{ fontSize: "0.72rem" }}>
                              <Icon name="fileText" size={12} /> View Case File
                            </button>
                            <button className="btn btn-sm btn-gold" style={{ fontSize: "0.72rem" }}>
                              <Icon name="arrowRight" size={12} /> Mark Resolved
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              );
            })()}
          </div>
        )}

        {/* =========================================================================
            TAB 5: JOB BOARD MANAGER
            ========================================================================= */}
        {activeTab === "jobs" && (
          <div className="card card-dark" style={{ padding: "2rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem", marginBottom: "1.5rem" }}>
              <div>
                <h3 style={{ fontSize: "1.35rem", fontWeight: 800, color: "#ffffff", marginBottom: "0.35rem" }}>Active Vacancy Board</h3>
                <p style={{ color: "var(--slate-400)", fontSize: "0.875rem", margin: 0 }}>
                  Employer-verified vacancies open for candidate matching. Click a vacancy to assign it to the selected candidate.
                </p>
              </div>
              <span className="badge badge-emerald" style={{ fontSize: "0.8rem", padding: "0.45rem 0.85rem" }}>
                {jobs.length} Live Vacancies
              </span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1.25rem" }}>
              {jobs.map((job) => {
                const matchedCount = allCandidates.filter(c => c.matchedJob?.id === job.id).length;
                return (
                  <div
                    key={job.id}
                    style={{
                      padding: "1.5rem",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "12px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.75rem",
                      transition: "border-color 0.2s",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div>
                        <span className="badge badge-navy" style={{ fontSize: "0.68rem", marginBottom: "0.35rem" }}>{job.field || job.category || "Healthcare"}</span>
                        <h4 style={{ fontSize: "1rem", fontWeight: 700, color: "#ffffff", margin: "0.2rem 0 0.15rem 0" }}>{job.title}</h4>
                        <p style={{ fontSize: "0.8125rem", color: "var(--slate-300)", margin: 0 }}>{job.employer} · {job.country}</p>
                      </div>
                      {job.sponsored && (
                        <span className="badge badge-gold" style={{ fontSize: "0.66rem", whiteSpace: "nowrap" }}>CoS Sponsored</span>
                      )}
                    </div>

                    <div style={{ display: "flex", gap: "1.5rem", fontSize: "0.8125rem", color: "var(--slate-400)" }}>
                      <span><strong style={{ color: "var(--emerald-400)" }}>{job.salary || "£34,500"}</strong> / yr</span>
                      <span>{job.contractType || "Permanent"}</span>
                      <span>{job.vacancies || 1} vacancy{(job.vacancies || 1) !== 1 ? "s" : ""}</span>
                    </div>

                    <div style={{ fontSize: "0.75rem", color: "var(--slate-400)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span>{matchedCount} candidate{matchedCount !== 1 ? "s" : ""} matched</span>
                      <div style={{ display: "flex", gap: "0.5rem" }}>
                        <button
                          className="btn btn-sm btn-gold"
                          style={{ fontSize: "0.72rem" }}
                          onClick={() => {
                            if (selectedCand) { assignEmployerMatch(job); setSelectedCand(selectedCand); }
                            else { setActiveTab("pipeline"); }
                          }}
                        >
                          <Icon name="userPlus" size={12} /> Match Candidate
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
              {jobs.length === 0 && (
                <div style={{ textAlign: "center", padding: "3rem 0", color: "var(--slate-400)", gridColumn: "1 / -1" }}>
                  <Icon name="briefcase" size={40} style={{ margin: "0 auto 0.75rem auto", opacity: 0.4 }} />
                  <p>No vacancies available. Add new employer opportunities to begin matching.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 6: DESTINATIONS & PROFESSIONAL FIELDS
            ========================================================================= */}
        {activeTab === "destinations" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))", gap: "1.5rem" }}>
            {/* Country Quotas Panel */}
            <div className="card card-dark" style={{ padding: "2rem" }}>
              <h3 style={{ fontSize: "1.2rem", fontWeight: 800, color: "#ffffff", marginBottom: "0.35rem" }}>Active Destination Countries</h3>
              <p style={{ color: "var(--slate-400)", fontSize: "0.8125rem", marginBottom: "1.5rem" }}>Candidate pipeline distribution by target country.</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {[
                  { flag: "GB", country: "United Kingdom", quota: 40, filled: allCandidates.filter(c => (c.professional?.preferredCountries || []).includes("United Kingdom")).length },
                  { flag: "IE", country: "Ireland", quota: 15, filled: allCandidates.filter(c => (c.professional?.preferredCountries || []).includes("Ireland")).length },
                  { flag: "CA", country: "Canada", quota: 20, filled: allCandidates.filter(c => (c.professional?.preferredCountries || []).includes("Canada")).length },
                  { flag: "AU", country: "Australia", quota: 12, filled: allCandidates.filter(c => (c.professional?.preferredCountries || []).includes("Australia")).length },
                  { flag: "DE", country: "Germany", quota: 10, filled: allCandidates.filter(c => (c.professional?.preferredCountries || []).includes("Germany")).length },
                  { flag: "US", country: "United States", quota: 8, filled: allCandidates.filter(c => (c.professional?.preferredCountries || []).includes("United States")).length },
                  { flag: "AE", country: "UAE", quota: 6, filled: allCandidates.filter(c => (c.professional?.preferredCountries || []).includes("UAE")).length },
                ].map(({ country, quota, filled }) => {
                  const pct = Math.min(100, Math.round((filled / quota) * 100));
                  return (
                    <div key={country}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8125rem", marginBottom: "0.3rem" }}>
                        <strong style={{ color: "#ffffff" }}>{country}</strong>
                        <span style={{ color: "var(--slate-400)" }}>{filled} / {quota} quota</span>
                      </div>
                      <div style={{ height: "7px", borderRadius: "4px", background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
                        <div style={{
                          height: "100%",
                          width: pct + "%",
                          borderRadius: "4px",
                          background: pct >= 90 ? "#ef4444" : pct >= 60 ? "var(--gold-500)" : "var(--emerald-500)",
                          transition: "width 0.4s ease",
                        }} />
                      </div>
                      <div style={{ fontSize: "0.6875rem", color: pct >= 90 ? "#fca5a5" : "var(--slate-400)", marginTop: "0.15rem", textAlign: "right" }}>
                        {pct}% filled
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Professional Fields Distribution */}
            <div className="card card-dark" style={{ padding: "2rem" }}>
              <h3 style={{ fontSize: "1.2rem", fontWeight: 800, color: "#ffffff", marginBottom: "0.35rem" }}>Candidate Field Distribution</h3>
              <p style={{ color: "var(--slate-400)", fontSize: "0.8125rem", marginBottom: "1.5rem" }}>Breakdown of enrolled candidates across all 28+ professional disciplines.</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                {Object.entries(
                  allCandidates.reduce((acc, c) => {
                    const f = c.professional?.field || "General";
                    acc[f] = (acc[f] || 0) + 1;
                    return acc;
                  }, {})
                )
                  .sort((a, b) => b[1] - a[1])
                  .map(([field, count]) => (
                    <div key={field} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.8125rem" }}>
                      <span style={{ color: "var(--slate-200)" }}>{field}</span>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                        <div style={{ width: "80px", height: "6px", borderRadius: "3px", background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
                          <div style={{
                            height: "100%",
                            width: (count / allCandidates.length * 100) + "%",
                            background: "var(--gold-500)",
                            borderRadius: "3px",
                          }} />
                        </div>
                        <span style={{ color: "var(--gold-400)", fontWeight: 700, minWidth: "18px", textAlign: "right" }}>{count}</span>
                      </div>
                    </div>
                  ))
                }
                {allCandidates.length === 0 && (
                  <p style={{ color: "var(--slate-500)", textAlign: "center", padding: "1rem 0" }}>No candidates registered yet.</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 7: ADMIN COMPLIANCE AUDIT LOG
            ========================================================================= */}
        {activeTab === "audit" && (
          <div className="card card-dark" style={{ padding: "2rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem", marginBottom: "1.5rem" }}>
              <div>
                <h3 style={{ fontSize: "1.35rem", fontWeight: 800, color: "#ffffff", marginBottom: "0.35rem" }}>
                  Administrative Compliance Audit Log
                </h3>
                <p style={{ color: "var(--slate-400)", fontSize: "0.875rem", margin: 0 }}>
                  Immutable timestamped ledger recording all admin operations, stage overrides, email dispatches, and payment verifications.
                </p>
              </div>
              <span className="badge badge-navy" style={{ fontSize: "0.8rem", padding: "0.45rem 0.85rem" }}>
                {auditLogs.length} Total Entries
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {auditLogs.length === 0 && (
                <div style={{ textAlign: "center", padding: "3rem 0", color: "var(--slate-400)" }}>
                  <Icon name="shield" size={36} style={{ margin: "0 auto 0.5rem auto", opacity: 0.4 }} />
                  <p>No admin actions have been logged yet.</p>
                </div>
              )}
              {[...auditLogs].reverse().map((log) => {
                const isPayment = log.action?.toLowerCase().includes("payment");
                const isOffer = log.action?.toLowerCase().includes("offer");
                const isStage = log.action?.toLowerCase().includes("stage") || log.action?.toLowerCase().includes("advance");
                const isChat = log.action?.toLowerCase().includes("reply") || log.action?.toLowerCase().includes("chat");
                const accentColor = isPayment ? "var(--emerald-400)" : isOffer ? "var(--gold-400)" : isStage ? "#818cf8" : isChat ? "#38bdf8" : "var(--slate-300)";
                return (
                  <div
                    key={log.id}
                    style={{
                      padding: "0.875rem 1.25rem",
                      background: "rgba(255, 255, 255, 0.03)",
                      border: "1px solid rgba(255, 255, 255, 0.06)",
                      borderLeft: "3px solid " + accentColor,
                      borderRadius: "6px",
                      display: "grid",
                      gridTemplateColumns: "auto 1fr auto",
                      gap: "1rem",
                      alignItems: "center",
                      fontSize: "0.8125rem",
                    }}
                  >
                    <span style={{ color: accentColor, fontWeight: 700, whiteSpace: "nowrap" }}>[{log.action}]</span>
                    <span style={{ color: "var(--slate-200)" }}>{log.details}</span>
                    <div style={{ textAlign: "right", color: "var(--slate-500)", fontSize: "0.72rem", whiteSpace: "nowrap" }}>
                      <div>{log.admin || "Pastor Olorunayo Oke"}</div>
                      <div>{new Date(log.timestamp).toLocaleString("en-GB", { dateStyle: "short", timeStyle: "short" })}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </div>

      {/* CV Modal */}
      {cvModalOpen && (
        <div className="modal-overlay" onClick={() => setCvModalOpen(false)}>
          <div className="modal-content modal-content-dark" onClick={(e) => e.stopPropagation()}>
            <h3>Update CV Enhancement</h3>
            <div className="form-group">
              <label className="form-label form-label-dark">Status</label>
              <select value={cvStatus} onChange={(e) => setCvStatus(e.target.value)} className="form-control form-control-dark form-select">
                <option value="Under Review">Under Review</option>
                <option value="Enhancement In Progress">Enhancement In Progress</option>
                <option value="Revision Required">Revision Required</option>
                <option value="Approved">Approved</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label form-label-dark">Recruiter Optimization Notes</label>
              <textarea value={cvNotes} onChange={(e) => setCvNotes(e.target.value)} className="form-control form-control-dark" rows="3" />
            </div>
            <button onClick={() => { updateCandidateCvReview(cvStatus, cvNotes); setCvModalOpen(false); }} className="btn btn-gold w-full">Save CV Status</button>
          </div>
        </div>
      )}

      {/* Interview Modal */}
      {interviewModalOpen && (
        <div className="modal-overlay" onClick={() => setInterviewModalOpen(false)}>
          <div className="modal-content modal-content-dark" onClick={(e) => e.stopPropagation()}>
            <h3>Schedule Pre-Interview</h3>
            <div className="form-group">
              <label className="form-label form-label-dark">Date</label>
              <input type="date" value={interviewDate} onChange={(e) => setInterviewDate(e.target.value)} className="form-control form-control-dark" />
            </div>
            <div className="form-group">
              <label className="form-label form-label-dark">Time</label>
              <input type="text" value={interviewTime} onChange={(e) => setInterviewTime(e.target.value)} className="form-control form-control-dark" />
            </div>
            <button onClick={() => { scheduleCandidatePreInterview(interviewDate, interviewTime, consultantName, interviewNotes); setInterviewModalOpen(false); }} className="btn btn-gold w-full">Confirm Schedule</button>
          </div>
        </div>
      )}

      {/* Match Modal */}
      {matchModalOpen && (
        <div className="modal-overlay" onClick={() => setMatchModalOpen(false)}>
          <div className="modal-content modal-content-dark" onClick={(e) => e.stopPropagation()}>
            <h3>Assign Employer Vacancy Match</h3>
            <div className="form-group">
              <label className="form-label form-label-dark">Select Vacancy</label>
              <select value={selectedMatchJobId} onChange={(e) => setSelectedMatchJobId(e.target.value)} className="form-control form-control-dark form-select">
                {jobs.map(j => (
                  <option key={j.id} value={j.id}>{j.title} ({j.employer} - {j.country})</option>
                ))}
              </select>
            </div>
            <button onClick={() => { const j = jobs.find(x => x.id === selectedMatchJobId) || jobs[0]; assignEmployerMatch(j); setMatchModalOpen(false); }} className="btn btn-gold w-full">Assign Match</button>
          </div>
        </div>
      )}

      {/* Offer Modal */}
      {offerModalOpen && (
        <div className="modal-overlay" onClick={() => setOfferModalOpen(false)}>
          <div className="modal-content modal-content-dark" onClick={(e) => e.stopPropagation()}>
            <div style={{ marginBottom: "1.25rem" }}>
              <h3 style={{ color: "#ffffff", marginBottom: "0.25rem" }}>Dispatch Official Job Offer</h3>
              <p style={{ color: "var(--slate-400)", fontSize: "0.875rem", margin: 0 }}>
                Offer letter will be dispatched to candidate:
                <strong style={{ color: "#ffffff" }}> {selectedCand?.account?.fullName || currentCandidate?.account?.fullName}</strong>
              </p>
            </div>

            {/* Email delivery notice */}
            <div style={{
              background: "rgba(16, 185, 129, 0.1)",
              border: "1px solid rgba(16, 185, 129, 0.35)",
              borderRadius: "8px",
              padding: "0.75rem 1rem",
              marginBottom: "1.25rem",
              display: "flex",
              alignItems: "center",
              gap: "0.6rem",
              fontSize: "0.8125rem",
            }}>
              <Icon name="mail" size={16} color="var(--emerald-400)" />
              <span style={{ color: "var(--emerald-300)" }}>
                Will be sent to:{" "}
                <strong style={{ color: "#ffffff" }}>
                  {selectedCand?.account?.email || currentCandidate?.account?.email || "candidate@example.com"}
                </strong>
              </span>
            </div>

            <div className="form-group">
              <label className="form-label form-label-dark">Sponsoring Employer</label>
              <input
                type="text"
                defaultValue={selectedCand?.matchedJob?.employer || selectedCand?.employerInterview?.employer || "NHS Foundation Trust / Healthcare Sponsor"}
                id="offer-employer-input"
                className="form-control form-control-dark"
                placeholder="e.g. Manchester University NHS Foundation Trust"
              />
            </div>
            <div className="form-group">
              <label className="form-label form-label-dark">Position / Job Title</label>
              <input type="text" value={offerPosition} onChange={(e) => setOfferPosition(e.target.value)} className="form-control form-control-dark" />
            </div>
            <div className="form-group">
              <label className="form-label form-label-dark">Annual Salary Package</label>
              <input type="text" value={offerSalary} onChange={(e) => setOfferSalary(e.target.value)} className="form-control form-control-dark" />
            </div>

            <div style={{ display: "flex", gap: "0.75rem" }}>
              <button
                onClick={() => {
                  const employerInput = document.getElementById("offer-employer-input");
                  const candId = selectedCand?.id || currentCandidate?.id;
                  dispatchJobOffer(
                    {
                      employer: employerInput?.value || selectedCand?.matchedJob?.employer || "Sponsoring Employer",
                      position: offerPosition,
                      salary: offerSalary,
                    },
                    candId
                  );
                  setOfferModalOpen(false);
                }}
                className="btn btn-emerald"
                style={{ flex: 1 }}
              >
                <Icon name="send" size={15} /> Send Offer to Email
              </button>
              <button onClick={() => setOfferModalOpen(false)} className="btn btn-outline-white">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Stage Override Modal */}
      {overrideModalOpen && (
        <div className="modal-overlay" onClick={() => setOverrideModalOpen(false)}>
          <div className="modal-content modal-content-dark" onClick={(e) => e.stopPropagation()}>
            <h3>Admin Stage Override</h3>
            <div className="form-group">
              <label className="form-label form-label-dark">Select Target Stage</label>
              <select value={overrideStage} onChange={(e) => setOverrideStage(e.target.value)} className="form-control form-control-dark form-select">
                {JOURNEY_STAGES.map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label form-label-dark">Set Status</label>
              <select value={overrideStatus} onChange={(e) => setOverrideStatus(e.target.value)} className="form-control form-control-dark form-select">
                <option value="Completed">Completed</option>
                <option value="Approved">Approved</option>
                <option value="In Review">In Review</option>
                <option value="Scheduled">Scheduled</option>
                <option value="Action Required">Action Required</option>
                <option value="Not Started">Not Started</option>
              </select>
            </div>
            <button onClick={() => { setCandidateStageDirect(overrideStage, overrideStatus); setOverrideModalOpen(false); }} className="btn btn-gold w-full">Execute Override with Audit Log</button>
          </div>
        </div>
      )}

      {/* Receipt Preview & Audit Modal */}
      {receiptModalCandidate && (
        <ReceiptViewerModal
          candidate={receiptModalCandidate}
          onClose={() => setReceiptModalCandidate(null)}
          onConfirm={confirmCandidatePayment}
          onReject={(cand) => {
            setReceiptModalCandidate(null);
            setRejectModalCandidate(cand);
          }}
          isAdmin={true}
        />
      )}

      {/* Rejection Reason Modal */}
      {rejectModalCandidate && (
        <div className="modal-overlay" onClick={() => setRejectModalCandidate(null)}>
          <div className="modal-content modal-content-dark" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ color: "#ffffff", marginBottom: "0.5rem" }}>Reject Payment Receipt</h3>
            <p style={{ color: "var(--slate-400)", fontSize: "0.875rem", marginBottom: "1rem" }}>
              Candidate: <strong>{rejectModalCandidate.account?.fullName}</strong>
            </p>
            <div className="form-group">
              <label className="form-label form-label-dark">Reason for Rejection / Re-upload Request</label>
              <textarea
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                className="form-control form-control-dark"
                rows="3"
              />
            </div>
            <div style={{ display: "flex", gap: "1rem" }}>
              <button
                type="button"
                onClick={() => {
                  rejectCandidatePayment(rejectModalCandidate.id, rejectReason);
                  setRejectModalCandidate(null);
                }}
                className="btn btn-ruby w-full"
              >
                Send Rejection & Request Re-upload
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
