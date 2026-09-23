import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { usePlatform } from "../../context/PlatformContext";
import { JOURNEY_STAGES } from "../../data";
import { Icon } from "../../components/Icons";
import ReceiptViewerModal from "../../components/ReceiptViewerModal";

const STATUS_CONFIG = {
  "Completed": { color: "var(--emerald-800)", bg: "var(--emerald-50)", border: "var(--emerald-500)", icon: "checkCircle" },
  "Approved": { color: "var(--emerald-800)", bg: "var(--emerald-50)", border: "var(--emerald-500)", icon: "checkCircle" },
  "Passed": { color: "var(--emerald-800)", bg: "var(--emerald-50)", border: "var(--emerald-500)", icon: "checkCircle" },
  "In Review": { color: "var(--gold-700)", bg: "var(--gold-50)", border: "var(--gold-400)", icon: "clock" },
  "Enhancement In Progress": { color: "var(--gold-700)", bg: "var(--gold-50)", border: "var(--gold-400)", icon: "refresh" },
  "Scheduled": { color: "var(--navy-800)", bg: "var(--navy-50)", border: "var(--navy-600)", icon: "calendar" },
  "Action Required": { color: "var(--ruby-700)", bg: "var(--ruby-100)", border: "var(--ruby-500)", icon: "alertTriangle" },
  "Not Started": { color: "var(--slate-500)", bg: "var(--slate-100)", border: "var(--slate-300)", icon: "clock" },
};

export default function Dashboard() {
  const {
    currentCandidate,
    calculateProfileCompletion,
    uploadCandidateDocument,
    acceptJobOffer,
    submitLegalCase,
    setActiveRole,
  } = usePlatform();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("timeline"); // timeline | stages | documents | legal | profile
  const [selectedStageInspect, setSelectedStageInspect] = useState(JOURNEY_STAGES[0].name);

  // Legal support state
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [receiptModalOpen, setReceiptModalOpen] = useState(false);
  const [legalForm, setLegalForm] = useState({
    title: "",
    category: "Visa & Work Permit Documentation",
    description: "",
    urgency: "High",
  });

  // Document upload state
  const [newDocName, setNewDocName] = useState("");
  const [newDocType, setNewDocType] = useState("Other Supporting Document");

  if (!currentCandidate) {
    return (
      <div style={{ padding: "6rem 0", textAlign: "center", backgroundColor: "var(--slate-100)" }}>
        <div className="container container-narrow">
          <div className="card" style={{ padding: "3rem" }}>
            <Icon name="user" size={48} color="var(--slate-400)" style={{ margin: "0 auto 1rem auto" }} />
            <h2>No Candidate Profile Found</h2>
            <p style={{ color: "var(--slate-600)", margin: "0.75rem 0 1.5rem 0" }}>
              Please register or select a pre-loaded candidate profile to explore the recruitment portal.
            </p>
            <Link to="/candidate/register" className="btn btn-gold">
              Register Candidate Profile
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const completion = calculateProfileCompletion();
  const journey = currentCandidate.journeyStatus || {};
  const isPaid = journey["£300 Consultation Payment"] === "Completed";
  const offerAvailable = journey["Job Offer"] === "Action Required" || currentCandidate.jobOffer;

  const handleUploadDoc = (e) => {
    e.preventDefault();
    if (!newDocName.trim()) return;
    uploadCandidateDocument({
      name: newDocName.endsWith(".pdf") ? newDocName : newDocName + ".pdf",
      type: newDocType,
    });
    setNewDocName("");
  };

  const handleLegalSubmit = (e) => {
    e.preventDefault();
    if (!legalForm.title || !legalForm.description) return;
    submitLegalCase(legalForm);
    setLegalModalOpen(false);
    setLegalForm({ title: "", category: "Visa & Work Permit Documentation", description: "", urgency: "High" });
  };

  return (
    <div style={{ backgroundColor: "var(--slate-100)", minHeight: "calc(100vh - 120px)", padding: "3rem 0" }}>
      <div className="container">
        
        {/* Candidate Dashboard Welcome Bar */}
        <div style={{
          background: "linear-gradient(135deg, #0a1628 0%, #162c4d 100%)",
          color: "#ffffff",
          borderRadius: "16px",
          padding: "2rem 2.5rem",
          marginBottom: "2rem",
          boxShadow: "var(--shadow-lg)",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1.5rem",
        }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
              <span className="badge badge-gold" style={{ fontSize: "0.75rem" }}>
                Candidate Portal · ID: {currentCandidate.id || "CAN-88291"}
              </span>
              <span style={{ fontSize: "0.8125rem", color: "var(--slate-300)" }}>
                {currentCandidate.professional?.field || "General Professional"}
              </span>
            </div>

            <h1 style={{ fontSize: "2rem", fontWeight: 800, color: "#ffffff", margin: 0 }}>
              Welcome, {currentCandidate.account?.fullName || "Candidate"}
            </h1>
            <p style={{ color: "var(--slate-300)", fontSize: "0.9375rem", margin: "0.25rem 0 0 0" }}>
              {currentCandidate.professional?.profession || "International Specialist"} · Target Destinations: {currentCandidate.professional?.preferredCountries?.join(", ") || "Global"}
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            <button
              onClick={() => setLegalModalOpen(true)}
              className="btn btn-sm"
              style={{
                background: "rgba(239, 68, 68, 0.2)",
                color: "#fca5a5",
                border: "1px solid rgba(239, 68, 68, 0.4)",
              }}
            >
              <Icon name="scale" size={15} /> Emergency Legal Desk
            </button>

            {!isPaid && (
              <Link to="/candidate/payment" className="btn btn-sm btn-gold">
                <Icon name="creditCard" size={15} /> Pay £300 Consultation
              </Link>
            )}

            <button
              onClick={() => { setActiveRole("candidate"); navigate("/candidate/login"); }}
              className="btn btn-sm btn-outline-white"
            >
              Sign Out
            </button>
          </div>
        </div>

        {/* Dynamic Payment Verification Alerts Banner */}
        {currentCandidate?.payment?.status === "Successful" || currentCandidate?.journeyStatus?.["£300 Consultation Payment"] === "Completed" ? (
          <div style={{
            background: "linear-gradient(135deg, rgba(16, 185, 129, 0.12) 0%, rgba(5, 150, 105, 0.18) 100%)",
            border: "1px solid rgba(16, 185, 129, 0.35)",
            borderRadius: "14px",
            padding: "1.25rem 1.75rem",
            marginBottom: "2rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1rem",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <div style={{
                width: "44px",
                height: "44px",
                borderRadius: "10px",
                background: "rgba(16, 185, 129, 0.2)",
                color: "#10b981",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}>
                <Icon name="shieldCheck" size={24} />
              </div>
              <div>
                <h4 style={{ color: "#065f46", fontSize: "1rem", fontWeight: 800, margin: "0 0 0.2rem 0" }}>
                  Payment Verified & Approved by Admin · £300 Fee Confirmed
                </h4>
                <p style={{ color: "#047857", fontSize: "0.84375rem", margin: 0 }}>
                  Transaction Ref: <strong>{currentCandidate?.payment?.reference || "OARL-TX-882910-GB"}</strong> · Stage 05 (International CV Enhancement) is now active.
                </p>
              </div>
            </div>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button
                onClick={() => setReceiptModalOpen(true)}
                className="btn btn-outline-dark btn-sm"
                style={{ padding: "0.5rem 0.85rem", fontSize: "0.8125rem", fontWeight: 700, borderColor: "#059669", color: "#065f46" }}
              >
                <Icon name="fileText" size={14} /> View Verified Receipt
              </button>
              <button
                onClick={() => setSelectedStage(JOURNEY_STAGES[4])}
                className="btn btn-emerald btn-sm"
                style={{ padding: "0.5rem 1rem", fontSize: "0.8125rem", fontWeight: 700 }}
              >
                Open Stage 05: CV Enhancement →
              </button>
            </div>
          </div>
        ) : currentCandidate?.payment?.status === "Pending Verification" ? (
          <div style={{
            background: "rgba(245, 158, 11, 0.12)",
            border: "1px solid rgba(245, 158, 11, 0.35)",
            borderRadius: "14px",
            padding: "1.25rem 1.75rem",
            marginBottom: "2rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1rem",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <div style={{
                width: "44px",
                height: "44px",
                borderRadius: "10px",
                background: "rgba(245, 158, 11, 0.2)",
                color: "#d97706",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}>
                <Icon name="clock" size={24} />
              </div>
              <div>
                <h4 style={{ color: "#92400e", fontSize: "1rem", fontWeight: 800, margin: "0 0 0.2rem 0" }}>
                  Payment Receipt Under Review by Finance Desk
                </h4>
                <p style={{ color: "#b45309", fontSize: "0.84375rem", margin: 0 }}>
                  Transfer Ref: <strong>{currentCandidate?.payment?.reference || "OARL-TX-PENDING"}</strong>. The Admin is auditing your payment slip. Once confirmed, Stage 05 will unlock.
                </p>
              </div>
            </div>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button
                onClick={() => setReceiptModalOpen(true)}
                className="btn btn-outline-dark btn-sm"
                style={{ padding: "0.5rem 0.85rem", fontSize: "0.8125rem", fontWeight: 700, borderColor: "#d97706", color: "#92400e" }}
              >
                <Icon name="fileText" size={14} /> View Uploaded Receipt
              </button>
              <Link
                to="/candidate/payment"
                className="btn btn-gold btn-sm"
                style={{ padding: "0.5rem 1rem", fontSize: "0.8125rem", fontWeight: 700 }}
              >
                Payment Desk →
              </Link>
            </div>
          </div>
        ) : null}

        {/* Profile Completion & Quick Alerts Strip */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1.5rem",
          marginBottom: "2rem",
        }}>
          {/* Profile Completion Card */}
          <div className="card" style={{ padding: "1.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
              <span style={{ fontSize: "0.875rem", fontWeight: 700, color: "var(--navy-950)" }}>
                Profile Completion
              </span>
              <strong style={{ color: "var(--gold-600)", fontSize: "1.1rem" }}>{completion}%</strong>
            </div>

            <div style={{
              width: "100%",
              height: "8px",
              background: "var(--slate-200)",
              borderRadius: "4px",
              overflow: "hidden",
              marginBottom: "0.75rem",
            }}>
              <div style={{
                width: `${completion}%`,
                height: "100%",
                background: "linear-gradient(90deg, var(--gold-500) 0%, var(--emerald-500) 100%)",
                borderRadius: "4px",
                transition: "width 0.3s ease",
              }} />
            </div>

            <p style={{ fontSize: "0.78125rem", color: "var(--slate-500)", margin: 0 }}>
              {completion === 100
                ? "Your credentials & profile are 100% complete and ready for matching."
                : "Complete all sections & upload credentials to expedite matching."}
            </p>
          </div>

          {/* Consultation Payment Status Card */}
          <div className="card" style={{ padding: "1.5rem", borderLeft: `4px solid ${isPaid ? "var(--emerald-600)" : "var(--gold-500)"}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
              <span style={{ fontSize: "0.875rem", fontWeight: 700, color: "var(--navy-950)" }}>
                Advisory &amp; Payment Desk
              </span>
              <span className={isPaid ? "badge badge-emerald" : "badge badge-blue"}>
                {isPaid ? "Verified & Active" : "Free Placement"}
              </span>
            </div>

            <p style={{ fontSize: "0.8125rem", color: "var(--slate-600)", margin: "0 0 0.75rem 0", lineHeight: 1.4 }}>
              {isPaid
                ? `Ref: ${currentCandidate.payment?.reference || "Verified"} · Stage 05 unlocked.`
                : "Candidate placement is 100% free. Contact our admissions desk directly for specialized services."}
            </p>

            <Link to="/candidate/payment" className="btn btn-sm btn-outline-navy" style={{ fontSize: "0.75rem", padding: "0.35rem 0.75rem" }}>
              Contact Company / View Desk →
            </Link>
          </div>

          {/* Job Offer Banner if Active */}
          {offerAvailable && (
            <div className="card" style={{ padding: "1.5rem", background: "var(--emerald-50)", borderColor: "var(--emerald-500)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                <Icon name="award" size={20} color="var(--emerald-700)" />
                <strong style={{ color: "var(--emerald-950)", fontSize: "0.9375rem" }}>Official Job Offer Received!</strong>
              </div>
              <p style={{ fontSize: "0.8125rem", color: "var(--emerald-900)", margin: "0 0 0.5rem 0" }}>
                {currentCandidate.jobOffer?.employer || "Sponsoring Employer"} has extended an official employment offer for <strong>{currentCandidate.jobOffer?.position || "Qualified Role"}</strong>.
              </p>
              {currentCandidate.jobOffer?.sentToEmail && (
                <p style={{ fontSize: "0.78125rem", color: "var(--emerald-800)", margin: "0 0 0.75rem 0", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                  <Icon name="mail" size={13} color="var(--emerald-700)" />
                  Offer letter sent to your email: <strong>{currentCandidate.jobOffer.sentToEmail}</strong>
                </p>
              )}
              <button
                onClick={() => { setActiveTab("stages"); setSelectedStageInspect("Job Offer"); }}
                className="btn btn-sm btn-emerald"
                style={{ fontSize: "0.75rem", padding: "0.35rem 0.75rem" }}
              >
                Inspect & Accept Offer →
              </button>
            </div>
          )}
        </div>

        {/* Dashboard Navigation Tabs */}
        <div style={{
          display: "flex",
          borderBottom: "1px solid var(--slate-200)",
          marginBottom: "2rem",
          gap: "0.5rem",
          overflowX: "auto",
        }}>
          {[
            { key: "timeline", label: "12-Stage Visual Roadmap", icon: "compass" },
            { key: "stages", label: "Interactive Stage Panels", icon: "award" },
            { key: "documents", label: "Document Vault", icon: "fileText" },
            { key: "legal", label: "Emergency Legal Desk", icon: "scale" },
            { key: "profile", label: "Profile Summary", icon: "user" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.875rem 1.25rem",
                border: "none",
                background: "none",
                borderBottom: activeTab === tab.key ? "3px solid var(--gold-500)" : "3px solid transparent",
                color: activeTab === tab.key ? "var(--navy-950)" : "var(--slate-500)",
                fontWeight: activeTab === tab.key ? 700 : 600,
                fontSize: "0.9375rem",
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "all 0.15s",
              }}
            >
              <Icon name={tab.icon} size={16} /> {tab.label}
            </button>
          ))}
        </div>

        {/* =========================================================================
            TAB 1: 12-STAGE VISUAL TIMELINE
            ========================================================================= */}
        {activeTab === "timeline" && (
          <div>
            <div className="card" style={{ padding: "2rem", marginBottom: "2rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
                <div>
                  <h3 style={{ fontSize: "1.35rem", fontWeight: 800, color: "var(--navy-950)", margin: 0 }}>
                    Official 12-Stage Recruitment Timeline
                  </h3>
                  <p style={{ fontSize: "0.875rem", color: "var(--slate-500)", margin: "0.25rem 0 0 0" }}>
                    Each stage reflects your real-time verified progress. Click any stage to open its detailed panel.
                  </p>
                </div>
              </div>

              {/* Timeline Grid */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {JOURNEY_STAGES.map((st) => {
                  const status = journey[st.name] || "Not Started";
                  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG["Not Started"];

                  return (
                    <div
                      key={st.id}
                      onClick={() => { setActiveTab("stages"); setSelectedStageInspect(st.name); }}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "1rem 1.25rem",
                        background: "#ffffff",
                        border: "1px solid var(--slate-200)",
                        borderRadius: "10px",
                        cursor: "pointer",
                        transition: "all 0.15s ease",
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.borderColor = "var(--gold-400)"}
                      onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--slate-200)"}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                        <span style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.8125rem",
                          fontWeight: 800,
                          color: "var(--gold-700)",
                          background: "var(--gold-100)",
                          padding: "0.2rem 0.5rem",
                          borderRadius: "4px",
                          minWidth: "32px",
                          textAlign: "center",
                        }}>
                          {st.id < 10 ? `0${st.id}` : st.id}
                        </span>

                        <div>
                          <h4 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--navy-950)", margin: 0 }}>
                            {st.name}
                          </h4>
                          <span style={{ fontSize: "0.78125rem", color: "var(--slate-500)" }}>
                            {st.shortDesc}
                          </span>
                        </div>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.35rem",
                            padding: "0.25rem 0.625rem",
                            borderRadius: "9999px",
                            fontSize: "0.75rem",
                            fontWeight: 700,
                            color: cfg.color,
                            backgroundColor: cfg.bg,
                            border: `1px solid ${cfg.border}`,
                          }}
                        >
                          <Icon name={cfg.icon} size={14} /> {status}
                        </span>
                        <Icon name="chevronRight" size={16} color="var(--slate-400)" />
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 2: INTERACTIVE STAGE PANELS (ALL 12 STAGES)
            ========================================================================= */}
        {activeTab === "stages" && (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "2rem",
            alignItems: "flex-start",
          }}>
            {/* Left Stage Selector */}
            <div className="card" style={{ padding: "1.25rem", maxHeight: "640px", overflowY: "auto" }}>
              <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--slate-500)", textTransform: "uppercase", display: "block", marginBottom: "0.75rem" }}>
                Select Stage to View Actions:
              </span>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                {JOURNEY_STAGES.map((st) => (
                  <button
                    key={st.id}
                    onClick={() => setSelectedStageInspect(st.name)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "0.625rem 0.875rem",
                      borderRadius: "8px",
                      border: "1px solid " + (selectedStageInspect === st.name ? "var(--gold-500)" : "transparent"),
                      background: selectedStageInspect === st.name ? "var(--gold-50)" : "transparent",
                      color: selectedStageInspect === st.name ? "var(--navy-950)" : "var(--slate-700)",
                      fontWeight: selectedStageInspect === st.name ? 700 : 500,
                      fontSize: "0.8125rem",
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    <span>{st.id < 10 ? `0${st.id}` : st.id}. {st.name}</span>
                    <span style={{ fontSize: "0.6875rem", color: "var(--slate-500)" }}>
                      {journey[st.name] || "Not Started"}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Right Stage Interactive Panel */}
            <div className="card" style={{ padding: "2.5rem" }}>
              
              {/* STAGE 01 & 02: PROFILE */}
              {(selectedStageInspect === "Registration" || selectedStageInspect === "Complete Profile") && (
                <div>
                  <span className="badge badge-emerald" style={{ marginBottom: "0.75rem" }}>Completed</span>
                  <h3 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "0.5rem" }}>
                    Candidate Profile & Registration
                  </h3>
                  <p style={{ fontSize: "0.9rem", color: "var(--slate-600)", marginBottom: "1.5rem" }}>
                    Your primary candidate account and personal/professional background have been verified in our system.
                  </p>

                  <div style={{
                    background: "var(--slate-50)",
                    border: "1px solid var(--slate-200)",
                    borderRadius: "10px",
                    padding: "1.25rem",
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "1rem",
                    fontSize: "0.875rem",
                  }}>
                    <div><strong>Full Name:</strong> {currentCandidate.account?.fullName}</div>
                    <div><strong>Email:</strong> {currentCandidate.account?.email}</div>
                    <div><strong>Field:</strong> {currentCandidate.professional?.field}</div>
                    <div><strong>Profession:</strong> {currentCandidate.professional?.profession}</div>
                    <div><strong>Experience:</strong> {currentCandidate.professional?.experience} Years</div>
                    <div><strong>Nationality:</strong> {currentCandidate.personal?.nationality}</div>
                  </div>
                </div>
              )}

              {/* STAGE 03: DOCUMENTS */}
              {selectedStageInspect === "Upload Documents" && (
                <div>
                  <span className="badge badge-emerald" style={{ marginBottom: "0.75rem" }}>Vault Active</span>
                  <h3 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "0.5rem" }}>
                    Candidate Document Vault
                  </h3>
                  <p style={{ fontSize: "0.9rem", color: "var(--slate-600)", marginBottom: "1.5rem" }}>
                    Your certificates, CV, and passport copies are securely stored. You can upload updated certifications anytime.
                  </p>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1.5rem" }}>
                    {currentCandidate.documents?.map((d) => (
                      <div key={d.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.75rem", background: "var(--slate-50)", border: "1px solid var(--slate-200)", borderRadius: "8px", fontSize: "0.875rem" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                          <Icon name="fileText" size={16} color="var(--gold-600)" />
                          <strong>{d.name}</strong> ({d.type})
                        </div>
                        <span className="badge badge-emerald">Verified</span>
                      </div>
                    ))}
                  </div>

                  <button onClick={() => setActiveTab("documents")} className="btn btn-sm btn-navy">
                    Manage Document Vault →
                  </button>
                </div>
              )}

              {/* STAGE 04: £300 CONSULTATION PAYMENT */}
              {selectedStageInspect === "£300 Consultation Payment" && (
                <div>
                  <span
                    className={
                      isPaid
                        ? "badge badge-emerald"
                        : currentCandidate.payment?.status === "Pending Verification"
                        ? "badge badge-gold"
                        : "badge badge-ruby"
                    }
                    style={{ marginBottom: "0.75rem" }}
                  >
                    {isPaid
                      ? "Confirmed & Verified by Admin"
                      : currentCandidate.payment?.status === "Pending Verification"
                      ? "Receipt Submitted · Pending Admin Audit"
                      : "Bank Transfer Required"}
                  </span>
                  <h3 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "0.5rem" }}>
                    Advisory, Consultation &amp; Payment Desk
                  </h3>
                  <p style={{ fontSize: "0.9rem", color: "var(--slate-600)", marginBottom: "1.5rem" }}>
                    Candidate job matching and placement is <strong>100% free of charge</strong> in compliance with international labor laws. For optional bespoke services (such as UK NHS-standard CV restructuring, test preparation, or personalized career counseling), payment instructions are provided directly by contacting our admissions office.
                  </p>

                  {isPaid ? (
                    <div style={{ background: "var(--slate-50)", border: "1px solid var(--slate-200)", borderRadius: "10px", padding: "1.25rem", marginBottom: "1.5rem", fontSize: "0.875rem" }}>
                      <div><strong>Payment Reference:</strong> {currentCandidate.payment?.reference}</div>
                      <div><strong>Amount:</strong> £300.00 GBP</div>
                      <div><strong>Payment Method:</strong> Direct Bank Transfer</div>
                      <div><strong>Confirmed By:</strong> {currentCandidate.payment?.confirmedBy || "Pastor Olorunayo Oke (CEO / Admin)"}</div>
                    </div>
                  ) : currentCandidate.payment?.status === "Pending Verification" ? (
                    <div style={{ background: "rgba(207, 168, 78, 0.12)", border: "1px solid rgba(207, 168, 78, 0.4)", borderRadius: "10px", padding: "1.25rem", marginBottom: "1.5rem", fontSize: "0.875rem" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem", color: "var(--gold-800)", fontWeight: 700 }}>
                        <Icon name="clock" size={18} /> Transfer Receipt Submitted for Admin Audit
                      </div>
                      <div><strong>Reference:</strong> {currentCandidate.payment?.reference}</div>
                      <div><strong>Sender:</strong> {currentCandidate.payment?.senderName}</div>
                      <div><strong>Receipt Document:</strong> <Icon name="fileText" size={14} style={{ verticalAlign: "middle" }} /> {currentCandidate.payment?.receiptFileName}</div>
                      <p style={{ margin: "0.5rem 0 0 0", color: "var(--slate-700)", fontSize: "0.8125rem" }}>
                        Our finance administrator is currently verifying the receipt against the bank ledger. Stage 05 (CV Enhancement) will unlock automatically upon confirmation.
                      </p>
                    </div>
                  ) : (
                    <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                      <Link to="/candidate/payment" className="btn btn-gold">
                        Contact Company / View Payment Desk →
                      </Link>
                      <a
                        href={COMPANY_INFO.whatsappDirect || "https://wa.me/447472196526"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-emerald"
                      >
                        <Icon name="messageSquare" size={16} /> Chat on WhatsApp
                      </a>
                    </div>
                  )}
                </div>
              )}

              {/* STAGE 05: INTERNATIONAL CV ENHANCEMENT */}
              {selectedStageInspect === "International CV Enhancement" && (
                <div>
                  <span className={isPaid ? "badge badge-emerald" : "badge badge-gold"} style={{ marginBottom: "0.75rem" }}>
                    {isPaid ? (currentCandidate.cvEnhancement?.status || "Under Review") : "Locked · Awaiting Payment Confirmation"}
                  </span>
                  <h3 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "0.5rem" }}>
                    International CV Enhancement
                  </h3>
                  <p style={{ fontSize: "0.9rem", color: "var(--slate-600)", marginBottom: "1.5rem" }}>
                    Our international recruitment specialists format and align your CV to target destination standards (UK NHS, EU Blue Card, Canadian LMIA, etc.).
                  </p>

                  {!isPaid ? (
                    <div style={{ background: "#fefce8", border: "1px solid #fef08a", borderRadius: "10px", padding: "1.25rem", color: "#854d0e", fontSize: "0.875rem" }}>
                      <strong style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}><Icon name="lock" size={14} /> Stage Locked:</strong> This stage unlocks automatically once your £300 bank transfer payment is confirmed by the Administrator.
                    </div>
                  ) : (
                    <>
                      <div style={{ background: "var(--slate-50)", border: "1px solid var(--slate-200)", borderRadius: "10px", padding: "1.25rem", marginBottom: "1.5rem", fontSize: "0.875rem" }}>
                        <div style={{ marginBottom: "0.5rem" }}>
                          <strong>Current Enhanced Version: </strong>
                          <span className="badge badge-navy">{currentCandidate.cvEnhancement?.version || "v2.1 International Standard"}</span>
                        </div>
                        <div style={{ marginBottom: "0.5rem" }}>
                          <strong>Recruiter Review Notes:</strong>
                          <p style={{ margin: "0.25rem 0 0 0", color: "var(--slate-700)", fontStyle: "italic" }}>
                            "{currentCandidate.cvEnhancement?.recruiterNotes || "CV under active review by Senior Healthcare Recruiter."}"
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => alert("Downloading formatted international CV: " + (currentCandidate.account?.fullName || "Candidate") + "_International_CV.pdf")}
                        className="btn btn-sm btn-navy"
                      >
                        <Icon name="download" size={16} /> Download Enhanced CV (PDF)
                      </button>
                    </>
                  )}
                </div>
              )}

              {/* STAGE 06: PRE-INTERVIEW */}
              {selectedStageInspect === "Pre-Interview" && (
                <div>
                  <span className="badge badge-navy" style={{ marginBottom: "0.75rem" }}>
                    {currentCandidate.preInterview?.status || "Scheduled"}
                  </span>
                  <h3 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "0.5rem" }}>
                    Pre-Interview Screening
                  </h3>
                  <p style={{ fontSize: "0.9rem", color: "var(--slate-600)", marginBottom: "1.5rem" }}>
                    Structured video screening session with your assigned recruitment consultant to validate credentials and communication readiness.
                  </p>

                  <div style={{ background: "var(--slate-50)", border: "1px solid var(--slate-200)", borderRadius: "10px", padding: "1.25rem", marginBottom: "1.5rem", fontSize: "0.875rem" }}>
                    <div><strong>Consultant Assigned:</strong> {currentCandidate.preInterview?.consultant || "Sarah Jenkins (Senior Recruiter)"}</div>
                    <div><strong>Scheduled Date & Time:</strong> {currentCandidate.preInterview?.scheduledDate || "2026-07-25"} at {currentCandidate.preInterview?.scheduledTime || "14:00 GMT"}</div>
                    <div><strong>Meeting Platform:</strong> {currentCandidate.preInterview?.method || "Microsoft Teams Video Call"}</div>
                    <div style={{ marginTop: "0.5rem" }}>
                      <strong>Consultant Feedback / Outcome:</strong>
                      <p style={{ margin: "0.25rem 0 0 0", color: "var(--slate-700)" }}>
                        "{currentCandidate.preInterview?.notes || "Candidate demonstrated thorough knowledge and readiness for international placement."}"
                      </p>
                    </div>
                  </div>

                  <a href="#meet" onClick={(e) => { e.preventDefault(); alert("Opening secure video meeting link..."); }} className="btn btn-sm btn-gold">
                    <Icon name="video" size={16} /> Join Scheduled Video Meeting
                  </a>
                </div>
              )}

              {/* STAGE 07: PROFESSIONAL ASSESSMENT */}
              {selectedStageInspect === "Professional Assessment" && (
                <div>
                  <span className="badge badge-emerald" style={{ marginBottom: "0.75rem" }}>
                    {currentCandidate.assessment?.status || "Passed"}
                  </span>
                  <h3 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "0.5rem" }}>
                    Field-Specific Competency Assessment
                  </h3>
                  <p style={{ fontSize: "0.9rem", color: "var(--slate-600)", marginBottom: "1.5rem" }}>
                    Technical and clinical evaluation rubric tailored specifically to {currentCandidate.professional?.field || "your profession"}.
                  </p>

                  {currentCandidate.assessment?.score ? (
                    <div style={{ background: "var(--slate-50)", border: "1px solid var(--slate-200)", borderRadius: "10px", padding: "1.25rem", marginBottom: "1.5rem" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                        <span style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--navy-950)" }}>
                          Overall Grade: {currentCandidate.assessment?.grade || "Distinction"}
                        </span>
                        <span style={{ fontSize: "1.35rem", fontWeight: 800, color: "var(--emerald-800)" }}>
                          {currentCandidate.assessment?.score}/100
                        </span>
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                        {currentCandidate.assessment?.rubric?.map((rub, i) => (
                          <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8125rem", padding: "0.35rem 0", borderBottom: "1px solid var(--slate-200)" }}>
                            <span>{rub.category}</span>
                            <strong>{rub.score}</strong>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <p style={{ color: "var(--slate-600)", fontSize: "0.875rem" }}>
                      Assessment scheduled following your pre-interview.
                    </p>
                  )}
                </div>
              )}

              {/* STAGE 08: EMPLOYER MATCHING */}
              {selectedStageInspect === "Employer Matching" && (
                <div>
                  <span className="badge badge-emerald" style={{ marginBottom: "0.75rem" }}>Matched</span>
                  <h3 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "0.5rem" }}>
                    Verified Employer Matching
                  </h3>
                  <p style={{ fontSize: "0.9rem", color: "var(--slate-600)", marginBottom: "1.5rem" }}>
                    Your assessed credentials have been matched to active, verified vacancies with visa sponsorship.
                  </p>

                  {currentCandidate.matchedJob ? (
                    <div className="card" style={{ background: "var(--slate-50)", padding: "1.5rem", marginBottom: "1.5rem" }}>
                      <span className="badge badge-navy" style={{ marginBottom: "0.5rem" }}>Direct Employer Match</span>
                      <h4 style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "0.25rem" }}>
                        {currentCandidate.matchedJob.title}
                      </h4>
                      <p style={{ color: "var(--slate-600)", fontSize: "0.875rem", marginBottom: "0.75rem" }}>
                        {currentCandidate.matchedJob.employer} · {currentCandidate.matchedJob.city ? `${currentCandidate.matchedJob.city}, ` : ""}{currentCandidate.matchedJob.country}
                      </p>
                      <strong style={{ color: "var(--emerald-800)", fontSize: "0.95rem" }}>
                        Remuneration: {currentCandidate.matchedJob.salary}
                      </strong>
                    </div>
                  ) : (
                    <p style={{ color: "var(--slate-600)", fontSize: "0.875rem" }}>
                      Recruitment team is actively matching your verified profile with employer vacancy quotas.
                    </p>
                  )}
                </div>
              )}

              {/* STAGE 09: EMPLOYER INTERVIEW */}
              {selectedStageInspect === "Employer Interview" && (
                <div>
                  <span className="badge badge-navy" style={{ marginBottom: "0.75rem" }}>
                    {currentCandidate.employerInterview?.status || "Scheduled"}
                  </span>
                  <h3 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "0.5rem" }}>
                    Direct Employer Hiring Panel Interview
                  </h3>
                  <p style={{ fontSize: "0.9rem", color: "var(--slate-600)", marginBottom: "1.5rem" }}>
                    Video interview conduct with the overseas hiring authority.
                  </p>

                  <div style={{ background: "var(--slate-50)", border: "1px solid var(--slate-200)", borderRadius: "10px", padding: "1.25rem", marginBottom: "1.5rem", fontSize: "0.875rem" }}>
                    <div><strong>Employer:</strong> {currentCandidate.employerInterview?.employer || currentCandidate.matchedJob?.employer || "St. Jude Healthcare Trust"}</div>
                    <div><strong>Interview Date & Time:</strong> {currentCandidate.employerInterview?.date || "2026-08-04"} at {currentCandidate.employerInterview?.time || "11:30 GMT"}</div>
                    <div><strong>Panel Interviewers:</strong> {currentCandidate.employerInterview?.interviewers || "Head of Department & HR Lead"}</div>
                    <div style={{ marginTop: "0.5rem" }}>
                      <strong>Employer Panel Feedback:</strong>
                      <p style={{ margin: "0.25rem 0 0 0", color: "var(--slate-700)", fontStyle: "italic" }}>
                        "{currentCandidate.employerInterview?.feedback || "Candidate passed interview with distinction. Offer letter generated."}"
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* STAGE 10: JOB OFFER */}
              {selectedStageInspect === "Job Offer" && (
                <div>
                  <span className="badge badge-emerald" style={{ marginBottom: "0.75rem" }}>
                    {currentCandidate.jobOffer?.status || "Offer Available"}
                  </span>
                  <h3 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "0.5rem" }}>
                    Official Employment Offer & Contract
                  </h3>

                  {currentCandidate.jobOffer ? (
                    <div style={{ background: "var(--emerald-50)", border: "1px solid var(--emerald-500)", borderRadius: "12px", padding: "1.75rem", marginBottom: "1.5rem" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
                        <Icon name="award" size={24} color="var(--emerald-700)" />
                        <h4 style={{ fontSize: "1.25rem", fontWeight: 800, color: "var(--emerald-950)", margin: 0 }}>
                          Congratulations! Offer Extended
                        </h4>
                      </div>

                      {/* Email delivery confirmation */}
                      {currentCandidate.jobOffer?.sentToEmail && (
                        <div style={{
                          background: "rgba(16, 185, 129, 0.12)",
                          border: "1px solid rgba(16, 185, 129, 0.4)",
                          borderRadius: "8px",
                          padding: "0.65rem 1rem",
                          marginBottom: "1rem",
                          display: "flex",
                          alignItems: "center",
                          gap: "0.5rem",
                          fontSize: "0.8125rem",
                          color: "var(--emerald-900)",
                        }}>
                          <Icon name="mail" size={15} color="var(--emerald-700)" />
                          <span>
                            Offer letter emailed to <strong>{currentCandidate.jobOffer.sentToEmail}</strong>
                            {currentCandidate.jobOffer.emailSentAt && (
                              <> on {new Date(currentCandidate.jobOffer.emailSentAt).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}</>
                            )}
                          </span>
                        </div>
                      )}

                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", fontSize: "0.875rem", color: "var(--emerald-900)", marginBottom: "1rem" }}>
                        <div><strong>Employer:</strong> {currentCandidate.jobOffer.employer}</div>
                        <div><strong>Position:</strong> {currentCandidate.jobOffer.position}</div>
                        <div><strong>Compensation:</strong> {currentCandidate.jobOffer.annualSalary}</div>
                        <div><strong>Contract:</strong> {currentCandidate.jobOffer.contractType}</div>
                      </div>

                      <div style={{ marginBottom: "1.25rem" }}>
                        <strong>Included Benefits & Sponsorship:</strong>
                        <ul style={{ paddingLeft: "1.25rem", margin: "0.25rem 0 0 0", fontSize: "0.8125rem", color: "var(--emerald-900)" }}>
                          {currentCandidate.jobOffer.benefits?.map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      </div>

                      {currentCandidate.jobOffer.status === "Accepted" ? (
                        <span className="badge badge-emerald" style={{ fontSize: "0.875rem", padding: "0.5rem 1rem" }}>
                          Offer Accepted by Candidate on {currentCandidate.jobOffer.acceptedDate || "2026-08-12"}
                        </span>
                      ) : (
                        <div style={{ display: "flex", gap: "1rem" }}>
                          <button onClick={() => acceptJobOffer()} className="btn btn-emerald w-full">
                            Accept Employment Offer & Begin Visa Support
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <p style={{ color: "var(--slate-600)", fontSize: "0.875rem" }}>
                      Awaiting employer final offer dispatch following interview completion.
                    </p>
                  )}
                </div>
              )}

              {/* STAGE 11: VISA & WORK PERMIT SUPPORT */}
              {selectedStageInspect === "Visa & Work Permit" && (
                <div>
                  <span className="badge badge-navy" style={{ marginBottom: "0.75rem" }}>
                    {currentCandidate.visaSupport?.status || "Application In Preparation"}
                  </span>
                  <h3 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "0.5rem" }}>
                    Visa & Work Permit Documentation Support
                  </h3>
                  <p style={{ fontSize: "0.9rem", color: "var(--slate-600)", marginBottom: "1.5rem" }}>
                    Coordination of Certificate of Sponsorship (CoS), biometric documentation, and consular submission.
                  </p>

                  <div style={{ background: "var(--slate-50)", border: "1px solid var(--slate-200)", borderRadius: "10px", padding: "1.25rem", marginBottom: "1.5rem", fontSize: "0.875rem" }}>
                    <div><strong>Visa Category:</strong> {currentCandidate.visaSupport?.visaCategory || "Skilled Worker Visa (Tier 2 / CoS Sponsored)"}</div>
                    <div><strong>Case Officer Assigned:</strong> {currentCandidate.visaSupport?.caseOfficer || "Marcus Becker (Senior Immigration Specialist)"}</div>
                    
                    <div style={{ marginTop: "1rem" }}>
                      <strong>Document Checklist & Clearance Status:</strong>
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", marginTop: "0.5rem" }}>
                        {(currentCandidate.visaSupport?.checklist || [
                          { item: "Valid International Passport", status: "Verified" },
                          { item: "Signed Employment Contract", status: "Verified" },
                          { item: "Certificate of Sponsorship (CoS)", status: "Issued" },
                          { item: "Tuberculosis (TB) Test Certificate", status: "Verified" },
                        ]).map((chk, idx) => (
                          <div key={idx} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8125rem", padding: "0.35rem 0", borderBottom: "1px solid var(--slate-200)" }}>
                            <span>{chk.item}</span>
                            <span className="badge badge-emerald">{chk.status}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div style={{
                    background: "rgba(207, 168, 78, 0.1)",
                    border: "1px solid rgba(207, 168, 78, 0.3)",
                    borderRadius: "8px",
                    padding: "0.875rem",
                    fontSize: "0.78125rem",
                    color: "var(--slate-700)",
                  }}>
                    <strong>Statutory Note:</strong> Visa grants remain subject to sovereign government immigration authority approval.
                  </div>
                </div>
              )}

              {/* STAGE 12: DEPLOYMENT READY */}
              {selectedStageInspect === "Deployment Ready" && (
                <div>
                  <span className="badge badge-emerald" style={{ marginBottom: "0.75rem" }}>
                    {currentCandidate.deployment?.status || "In Transit / Departure Scheduled"}
                  </span>
                  <h3 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "0.5rem" }}>
                    Deployment Ready & Relocation
                  </h3>
                  <p style={{ fontSize: "0.9rem", color: "var(--slate-600)", marginBottom: "1.5rem" }}>
                    Travel preparation, flight tickets, airport meet & greet, and initial accommodation onboarding.
                  </p>

                  <div style={{ background: "var(--slate-50)", border: "1px solid var(--slate-200)", borderRadius: "10px", padding: "1.25rem", marginBottom: "1.5rem", fontSize: "0.875rem" }}>
                    <div><strong>Destination:</strong> {currentCandidate.deployment?.destination || "Manchester, United Kingdom"}</div>
                    <div><strong>Sponsor Employer:</strong> {currentCandidate.deployment?.employer || currentCandidate.jobOffer?.employer || "St. Jude Healthcare Trust"}</div>
                    <div><strong>Flight Schedule:</strong> {currentCandidate.deployment?.flightDate || "2026-09-02"} ({currentCandidate.deployment?.flightNumber || "British Airways BA 0075"})</div>
                    <div><strong>Arrival Point:</strong> {currentCandidate.deployment?.arrivalPoint || "Manchester International Airport (MAN)"}</div>
                    <div style={{ marginTop: "0.5rem" }}>
                      <strong>Emergency 24/7 Relocation Hotline:</strong> {currentCandidate.deployment?.emergencyHotline || "+44 (0) 20 8123 9999"}
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 3: DOCUMENT VAULT
            ========================================================================= */}
        {activeTab === "documents" && (
          <div className="card" style={{ padding: "2.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.5rem" }}>
              <div>
                <h3 style={{ fontSize: "1.4rem", fontWeight: 800, color: "var(--navy-950)", margin: 0 }}>
                  Candidate Document Vault
                </h3>
                <p style={{ color: "var(--slate-600)", fontSize: "0.875rem", margin: "0.25rem 0 0 0" }}>
                  Secure cloud repository for your verified CV, passport, degree certificates, and professional licences.
                </p>
              </div>
            </div>

            {/* Upload New Document Form */}
            <form onSubmit={handleUploadDoc} style={{
              background: "var(--slate-50)",
              border: "1px solid var(--slate-200)",
              borderRadius: "10px",
              padding: "1.25rem",
              marginBottom: "2rem",
              display: "grid",
              gridTemplateColumns: "1fr 1fr auto",
              gap: "1rem",
              alignItems: "flex-end",
            }}>
              <div>
                <label className="form-label">Document Name</label>
                <input
                  type="text"
                  required
                  value={newDocName}
                  onChange={(e) => setNewDocName(e.target.value)}
                  placeholder="e.g. Police_Clearance_Cert.pdf"
                  className="form-control"
                />
              </div>
              <div>
                <label className="form-label">Category</label>
                <select
                  value={newDocType}
                  onChange={(e) => setNewDocType(e.target.value)}
                  className="form-control form-select"
                >
                  <option value="CV / Resume">CV / Resume</option>
                  <option value="Passport">International Passport</option>
                  <option value="Degree Certificate">Degree / Academic Certificate</option>
                  <option value="Professional Licence">Professional Licence</option>
                  <option value="Medical Clearance">Medical Clearance / TB Test</option>
                  <option value="Police Clearance">Police Clearance</option>
                  <option value="Other Supporting Document">Other Supporting Document</option>
                </select>
              </div>
              <div>
                <button type="submit" className="btn btn-navy">
                  <Icon name="upload" size={16} /> Upload File
                </button>
              </div>
            </form>

            {/* Documents List */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {(currentCandidate.documents || []).map((doc) => (
                <div
                  key={doc.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "1rem 1.25rem",
                    background: "#ffffff",
                    border: "1px solid var(--slate-200)",
                    borderRadius: "8px",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    <div style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "8px",
                      background: "var(--gold-100)",
                      color: "var(--gold-700)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}>
                      <Icon name="fileText" size={18} />
                    </div>
                    <div>
                      <h4 style={{ fontSize: "0.9375rem", fontWeight: 700, margin: 0, color: "var(--navy-950)" }}>
                        {doc.name}
                      </h4>
                      <span style={{ fontSize: "0.75rem", color: "var(--slate-500)" }}>
                        {doc.type} · {doc.size || "1.2 MB"} · Uploaded: {doc.uploadDate || "Recent"}
                      </span>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <span className="badge badge-emerald">Verified Vault File</span>
                    <button
                      onClick={() => alert("Downloading document: " + doc.name)}
                      className="btn btn-sm btn-outline-dark"
                    >
                      <Icon name="download" size={14} /> Download
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* =========================================================================
            TAB 4: EMERGENCY LEGAL & IMMIGRATION SUPPORT DESK
            ========================================================================= */}
        {activeTab === "legal" && (
          <div className="card" style={{ padding: "2.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.5rem" }}>
              <div>
                <span className="eyebrow"><Icon name="scale" size={16} /> Regulated Support</span>
                <h3 style={{ fontSize: "1.4rem", fontWeight: 800, color: "var(--navy-950)", margin: 0 }}>
                  Emergency Legal & Immigration Support Hub
                </h3>
                <p style={{ color: "var(--slate-600)", fontSize: "0.875rem", margin: "0.25rem 0 0 0" }}>
                  Available across all professional fields for missing documentation, work permit queries, or referral to regulated immigration lawyers.
                </p>
              </div>

              <button onClick={() => setLegalModalOpen(true)} className="btn btn-sm btn-gold">
                <Icon name="plus" size={15} /> Log Emergency Legal Case
              </button>
            </div>

            {/* Cases List */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {(currentCandidate.legalCases?.length === 0 || !currentCandidate.legalCases) ? (
                <div style={{
                  padding: "3rem",
                  textAlign: "center",
                  background: "var(--slate-50)",
                  borderRadius: "10px",
                  border: "1px dashed var(--slate-300)",
                }}>
                  <Icon name="scale" size={36} color="var(--slate-400)" style={{ margin: "0 auto 0.75rem auto" }} />
                  <p style={{ color: "var(--slate-600)", margin: 0 }}>
                    No active legal or immigration cases logged. If you encounter any documentation discrepancy or visa query, click "Log Emergency Legal Case".
                  </p>
                </div>
              ) : (
                currentCandidate.legalCases.map((c) => (
                  <div
                    key={c.id}
                    style={{
                      background: "var(--slate-50)",
                      border: "1px solid var(--slate-200)",
                      borderRadius: "10px",
                      padding: "1.25rem",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
                      <div>
                        <span className="badge badge-navy" style={{ fontSize: "0.6875rem", marginBottom: "0.25rem" }}>{c.id} · {c.category}</span>
                        <h4 style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--navy-950)", margin: 0 }}>{c.title}</h4>
                      </div>
                      <span className="badge badge-gold">{c.status}</span>
                    </div>

                    <p style={{ fontSize: "0.875rem", color: "var(--slate-700)", margin: "0.5rem 0 0.75rem 0", lineHeight: 1.5 }}>
                      {c.description}
                    </p>

                    <div style={{
                      background: "#ffffff",
                      border: "1px solid var(--slate-200)",
                      borderRadius: "6px",
                      padding: "0.75rem",
                      fontSize: "0.8125rem",
                    }}>
                      <strong>Assigned Unit:</strong> {c.assignedSpecialist}
                      <p style={{ color: "var(--slate-600)", margin: "0.25rem 0 0 0" }}>
                        {c.notes}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 5: PROFILE SUMMARY
            ========================================================================= */}
        {activeTab === "profile" && (
          <div className="card" style={{ padding: "2.5rem" }}>
            <h3 style={{ fontSize: "1.4rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "1.5rem" }}>
              Candidate Professional Record
            </h3>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "2rem" }}>
              <div>
                <h4 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--gold-700)", marginBottom: "0.75rem", textTransform: "uppercase" }}>
                  Account & Personal Details
                </h4>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", fontSize: "0.875rem" }}>
                  <div><strong>Legal Name:</strong> {currentCandidate.account?.fullName}</div>
                  <div><strong>Email:</strong> {currentCandidate.account?.email}</div>
                  <div><strong>Phone:</strong> {currentCandidate.account?.phone}</div>
                  <div><strong>Nationality:</strong> {currentCandidate.personal?.nationality}</div>
                  <div><strong>Country of Residence:</strong> {currentCandidate.personal?.countryOfResidence}</div>
                  <div><strong>City / Address:</strong> {currentCandidate.personal?.city}, {currentCandidate.personal?.countryOfResidence}</div>
                </div>
              </div>

              <div>
                <h4 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--gold-700)", marginBottom: "0.75rem", textTransform: "uppercase" }}>
                  Professional Qualifications
                </h4>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", fontSize: "0.875rem" }}>
                  <div><strong>Sector:</strong> {currentCandidate.professional?.field}</div>
                  <div><strong>Profession:</strong> {currentCandidate.professional?.profession}</div>
                  <div><strong>Job Title:</strong> {currentCandidate.professional?.jobTitle || "Qualified Specialist"}</div>
                  <div><strong>Experience:</strong> {currentCandidate.professional?.experience} Years</div>
                  <div><strong>Education:</strong> {currentCandidate.professional?.education}</div>
                  <div><strong>Certifications:</strong> {currentCandidate.professional?.certifications || "Verified"}</div>
                  <div><strong>Skills:</strong> {currentCandidate.professional?.skills}</div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Emergency Legal Support Case Creation Modal */}
      {legalModalOpen && (
        <div className="modal-overlay" onClick={() => setLegalModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.25rem" }}>
              <div>
                <span className="eyebrow" style={{ color: "var(--ruby-600)", marginBottom: "0.25rem" }}>Emergency Case Request</span>
                <h3 style={{ fontSize: "1.5rem", fontWeight: 800 }}>Submit Legal / Immigration Ticket</h3>
              </div>
              <button onClick={() => setLegalModalOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--slate-400)" }}>
                <Icon name="x" size={24} />
              </button>
            </div>

            <form onSubmit={handleLegalSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Case Subject / Issue Title *</label>
                <input
                  type="text"
                  required
                  value={legalForm.title}
                  onChange={(e) => setLegalForm({ ...legalForm, title: e.target.value })}
                  placeholder="e.g. Discrepancy on Degree Verification or CoS query"
                  className="form-control"
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Category</label>
                  <select
                    value={legalForm.category}
                    onChange={(e) => setLegalForm({ ...legalForm, category: e.target.value })}
                    className="form-control form-select"
                  >
                    <option value="Visa & Work Permit Documentation">Visa & Work Permit Documentation</option>
                    <option value="Missing / Incomplete Certificates">Missing / Incomplete Certificates</option>
                    <option value="Incorrect Documentation Notice">Incorrect Documentation Notice</option>
                    <option value="Council Registration Guidance">Council Registration Guidance</option>
                    <option value="Other Legal Assistance">Other Legal Assistance</option>
                  </select>
                </div>

                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Urgency</label>
                  <select
                    value={legalForm.urgency}
                    onChange={(e) => setLegalForm({ ...legalForm, urgency: e.target.value })}
                    className="form-control form-select"
                  >
                    <option value="Standard">Standard (Within 24-48 hours)</option>
                    <option value="High">High (Within 12-24 hours)</option>
                    <option value="Critical Emergency">Critical Emergency (Immediate)</option>
                  </select>
                </div>
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Detailed Explanation of Issue *</label>
                <textarea
                  required
                  value={legalForm.description}
                  onChange={(e) => setLegalForm({ ...legalForm, description: e.target.value })}
                  placeholder="Provide precise details regarding the document or immigration matter..."
                  className="form-control"
                  rows="4"
                />
              </div>

              <div style={{
                background: "var(--slate-50)",
                border: "1px solid var(--slate-200)",
                borderRadius: "8px",
                padding: "0.875rem",
                fontSize: "0.78125rem",
                color: "var(--slate-600)",
              }}>
                <strong>Notice:</strong> Where formal statutory legal counsel is required, cases are referred to appropriately qualified legal and immigration professionals.
              </div>

              <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.5rem" }}>
                <button type="submit" className="btn btn-gold w-full">
                  Submit Case to Legal Review Desk
                </button>
                <button type="button" onClick={() => setLegalModalOpen(false)} className="btn btn-outline-dark">
                  Cancel
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* Receipt Fullscreen Viewer Modal */}
      {receiptModalOpen && (
        <ReceiptViewerModal
          candidate={currentCandidate}
          onClose={() => setReceiptModalOpen(false)}
          isAdmin={false}
        />
      )}

    </div>
  );
}
