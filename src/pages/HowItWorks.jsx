import React, { useState } from "react";
import { Link } from "react-router-dom";
import { JOURNEY_STAGES } from "../data";
import { Icon } from "../components/Icons";

export default function HowItWorks() {
  const [activeStageId, setActiveStageId] = useState(1);

  const STAGE_DETAILS = [
    {
      id: 1,
      name: "Registration",
      icon: "user",
      summary: "Candidate creates a secure account with contact credentials.",
      whatHappens: "You register on the platform with your full name, email, phone number, and password. You receive instant access to the Candidate Portal.",
      requirements: "Valid email address and international phone number.",
      timeframe: "Immediate (Under 2 minutes)",
    },
    {
      id: 2,
      name: "Complete Profile",
      icon: "fileText",
      summary: "Detailed personal, educational, and professional background capture.",
      whatHappens: "You fill in your complete profile covering nationality, address, professional field, job title, years of experience, qualifications, language competencies, and target destination countries.",
      requirements: "Complete work history, educational degrees, and target job preferences.",
      timeframe: "10 - 15 minutes",
    },
    {
      id: 3,
      name: "Upload Documents",
      icon: "upload",
      summary: "Secure storage of CV, Passport, licences, and certifications.",
      whatHappens: "You upload your original CV, international passport data page, educational degree certificates, professional licences (e.g. Nursing council, Engineering board), and reference letters.",
      requirements: "PDF, DOCX, or high-resolution images up to 10MB each.",
      timeframe: "Immediate upload",
    },
    {
      id: 4,
      name: "£300 Consultation / Deployment Payment",
      icon: "creditCard",
      summary: "Mandatory fee covering professional consultation, CV restructuring, and screening.",
      whatHappens: "Upon completing your profile, you review the clear service terms and process the required £300 consultation/deployment fee via our secure GBP Stripe gateway. Payment is verified server-side.",
      requirements: "Debit/Credit Card or International Bank Transfer. Explicit acceptance of non-refundable terms.",
      timeframe: "Instant verification",
    },
    {
      id: 5,
      name: "International CV Enhancement",
      icon: "award",
      summary: "Professional restructuring of your CV for target destination markets.",
      whatHappens: "Our Senior International Recruitment Consultants restructure your resume to meet the strict formatting and ATS criteria of the UK, EU Blue Card, Canadian LMIA, or Gulf employers. Achievements are emphasized and keywords optimized.",
      requirements: "Existing CV uploaded during Stage 3.",
      timeframe: "2 - 4 business days",
    },
    {
      id: 6,
      name: "Pre-Interview",
      icon: "video",
      summary: "Structured video screening with a named recruitment consultant.",
      whatHappens: "You participate in a 30-minute structured video interview with your assigned consultant to review your motivation, communication skills, international readiness, and specific country requirements.",
      requirements: "Reliable internet connection and webcam for Google Meet / Microsoft Teams.",
      timeframe: "Scheduled at candidate convenience",
    },
    {
      id: 7,
      name: "Professional Assessment",
      icon: "checkCircle",
      summary: "Field-specific technical and competency evaluation.",
      whatHappens: "You complete a tailored competency assessment aligned with your profession (e.g., Clinical protocols for nurses, code/system design for developers, IFRS standards for accountants).",
      requirements: "Completion of technical questionnaire or scenario-based evaluation.",
      timeframe: "1 - 2 business days",
    },
    {
      id: 8,
      name: "Employer Matching",
      icon: "briefcase",
      summary: "Direct algorithmic and recruiter-vetted matching to live corporate vacancies.",
      whatHappens: "Our recruitment team matches your assessed profile with verified global employers holding active visa sponsorship quotas. You receive notification of potential employer matches.",
      requirements: "Successful completion of Stages 1 through 7.",
      timeframe: "Continuous active matching",
    },
    {
      id: 9,
      name: "Employer Interview",
      icon: "users",
      summary: "Direct interview with international hiring managers.",
      whatHappens: "You attend formal video interviews directly with the overseas employer's hiring panel. Our team provides comprehensive briefing notes and mock interview guidance in advance.",
      requirements: "Punctual attendance and professional attire on video.",
      timeframe: "Scheduled according to employer panel availability",
    },
    {
      id: 10,
      name: "Job Offer",
      icon: "fileText",
      summary: "Official offer letter, contract review, and compensation package.",
      whatHappens: "Upon successful interview, the employer issues an official Employment Offer Letter and Contract outlining salary, working hours, benefits, and sponsorship terms. You review and accept within the portal.",
      requirements: "Formal digital signature/acceptance within the deadline.",
      timeframe: "3 - 7 business days following final interview",
    },
    {
      id: 11,
      name: "Visa & Work Permit Support",
      icon: "shieldCheck",
      summary: "Guidance on Certificate of Sponsorship (CoS), biometric appointments, and checklists.",
      whatHappens: "Our team coordinates your visa checklist, Certificate of Sponsorship issuance, TB medical clearances, and consular documentation. Complex matters are handled through regulated immigration lawyers.",
      requirements: "Submission of government-mandated biometric and medical clearances.",
      timeframe: "3 - 10 weeks depending on target country",
    },
    {
      id: 12,
      name: "Deployment Ready & Relocation",
      icon: "plane",
      summary: "Flight coordination, pre-departure briefings, airport arrival, and onboarding.",
      whatHappens: "Your deployment status is marked DEPLOYMENT READY. We provide arrival guidelines, accommodation details, employer contact point, and 24/7 transition support.",
      requirements: "Stamped entry visa and travel tickets.",
      timeframe: "Milestone schedule leading to flight departure",
    },
  ];

  const activeStage = STAGE_DETAILS.find((s) => s.id === activeStageId) || STAGE_DETAILS[0];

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
          <span className="eyebrow eyebrow-dark"><Icon name="compass" size={16} /> Structured Pipeline</span>
          <h1 style={{ fontSize: "2.75rem", fontWeight: 800, color: "#ffffff", marginBottom: "1rem" }}>
            How The Recruitment Journey Works
          </h1>
          <p style={{ fontSize: "1.125rem", color: "var(--slate-300)", maxWidth: "700px", lineHeight: 1.6 }}>
            A transparent, step-by-step roadmap from your initial registration to international deployment. No skipped stages, no ambiguity.
          </p>
        </div>
      </section>

      {/* Interactive 12-Stage Explorer */}
      <section className="section section-light">
        <div className="container">
          
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "2.5rem",
            alignItems: "flex-start",
          }}>
            
            {/* Left Stage Stepper Menu */}
            <div style={{
              background: "var(--slate-50)",
              border: "1px solid var(--slate-200)",
              borderRadius: "16px",
              padding: "1.25rem",
              maxHeight: "680px",
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem",
            }}>
              <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--slate-500)", textTransform: "uppercase", padding: "0.5rem", letterSpacing: "0.08em" }}>
                Select Stage to Inspect:
              </span>

              {STAGE_DETAILS.map((stage) => (
                <button
                  key={stage.id}
                  onClick={() => setActiveStageId(stage.id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0.75rem 1rem",
                    borderRadius: "10px",
                    border: "1px solid " + (activeStageId === stage.id ? "var(--gold-500)" : "transparent"),
                    background: activeStageId === stage.id ? "#ffffff" : "transparent",
                    boxShadow: activeStageId === stage.id ? "var(--shadow-sm)" : "none",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "all 0.15s ease",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    <span style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.75rem",
                      fontWeight: 800,
                      color: activeStageId === stage.id ? "var(--gold-700)" : "var(--slate-400)",
                    }}>
                      {stage.id < 10 ? `0${stage.id}` : stage.id}
                    </span>
                    <span style={{
                      fontSize: "0.875rem",
                      fontWeight: activeStageId === stage.id ? 700 : 600,
                      color: activeStageId === stage.id ? "var(--navy-950)" : "var(--slate-700)",
                    }}>
                      {stage.name}
                    </span>
                  </div>

                  <Icon name={stage.icon} size={16} color={activeStageId === stage.id ? "var(--gold-600)" : "var(--slate-400)"} />
                </button>
              ))}
            </div>

            {/* Right Detailed Stage Inspector */}
            <div className="card" style={{ padding: "2.5rem", borderLeft: "4px solid var(--gold-500)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
                <span style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.875rem",
                  fontWeight: 800,
                  color: "var(--gold-600)",
                  background: "var(--gold-100)",
                  padding: "0.25rem 0.75rem",
                  borderRadius: "6px",
                }}>
                  Stage {activeStage.id < 10 ? `0${activeStage.id}` : activeStage.id} of 12
                </span>
                <span className="badge badge-navy">Enforced Pipeline Milestone</span>
              </div>

              <h2 style={{ fontSize: "2rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "0.75rem" }}>
                {activeStage.name}
              </h2>

              <p style={{ fontSize: "1.1rem", color: "var(--gold-700)", fontWeight: 600, marginBottom: "1.5rem" }}>
                {activeStage.summary}
              </p>

              <div style={{ marginBottom: "1.5rem" }}>
                <h4 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--navy-900)", marginBottom: "0.5rem" }}>
                  What Happens During This Stage?
                </h4>
                <p style={{ fontSize: "0.95rem", color: "var(--slate-700)", lineHeight: 1.7, margin: 0 }}>
                  {activeStage.whatHappens}
                </p>
              </div>

              <div style={{
                background: "var(--slate-50)",
                border: "1px solid var(--slate-200)",
                borderRadius: "10px",
                padding: "1.25rem",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "1rem",
                marginBottom: "2rem",
              }}>
                <div>
                  <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--slate-500)", textTransform: "uppercase", display: "block", marginBottom: "0.2rem" }}>
                    Candidate Prerequisites
                  </span>
                  <span style={{ fontSize: "0.875rem", color: "var(--slate-800)", fontWeight: 600 }}>
                    {activeStage.requirements}
                  </span>
                </div>
                <div>
                  <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--slate-500)", textTransform: "uppercase", display: "block", marginBottom: "0.2rem" }}>
                    Typical Processing Time
                  </span>
                  <span style={{ fontSize: "0.875rem", color: "var(--slate-800)", fontWeight: 600 }}>
                    {activeStage.timeframe}
                  </span>
                </div>
              </div>

              <div style={{ display: "flex", gap: "1rem" }}>
                <Link to="/candidate/register" className="btn btn-gold">
                  Begin Stage 01: Register Profile
                </Link>
                {activeStage.id < 12 && (
                  <button
                    onClick={() => setActiveStageId(activeStage.id + 1)}
                    className="btn btn-outline-dark"
                  >
                    Next Stage: Stage 0{activeStage.id + 1} →
                  </button>
                )}
              </div>

            </div>

          </div>

        </div>
      </section>
    </div>
  );
}
