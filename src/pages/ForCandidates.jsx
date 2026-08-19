import React from "react";
import { Link } from "react-router-dom";
import { usePlatform } from "../context/PlatformContext";
import { Icon } from "../components/Icons";

export default function ForCandidates() {
  const { setActiveRole } = usePlatform();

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
          <span className="eyebrow eyebrow-dark"><Icon name="user" size={16} /> Professional Career Mobility</span>
          <h1 style={{ fontSize: "2.75rem", fontWeight: 800, color: "#ffffff", marginBottom: "1rem" }}>
            For Candidates & International Professionals
          </h1>
          <p style={{ fontSize: "1.125rem", color: "var(--slate-300)", maxWidth: "700px", lineHeight: 1.6 }}>
            Your structured pathway to verified international careers across the UK, Europe, Canada, Australia, and the Gulf.
          </p>
        </div>
      </section>

      {/* Candidate Roadmap & Benefits */}
      <section className="section section-light">
        <div className="container">
          
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "2.5rem",
            marginBottom: "3.5rem",
          }}>
            <div className="card">
              <div style={{
                width: "44px",
                height: "44px",
                borderRadius: "10px",
                background: "var(--gold-100)",
                color: "var(--gold-700)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "1rem",
              }}>
                <Icon name="fileText" size={22} />
              </div>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "0.5rem" }}>
                International Standard CV Restructuring
              </h3>
              <p style={{ color: "var(--slate-600)", fontSize: "0.9rem", lineHeight: 1.6, margin: 0 }}>
                Our recruitment specialists rebuild your resume to meet destination-specific applicant tracking system (ATS) algorithms and hiring manager expectations.
              </p>
            </div>

            <div className="card">
              <div style={{
                width: "44px",
                height: "44px",
                borderRadius: "10px",
                background: "var(--navy-50)",
                color: "var(--navy-800)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "1rem",
              }}>
                <Icon name="video" size={22} />
              </div>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "0.5rem" }}>
                Pre-Interview Preparation & Screening
              </h3>
              <p style={{ color: "var(--slate-600)", fontSize: "0.9rem", lineHeight: 1.6, margin: 0 }}>
                Gain confidence with structured pre-interviews and clinical/technical assessments conducted by experienced consultants before meeting international employers.
              </p>
            </div>

            <div className="card">
              <div style={{
                width: "44px",
                height: "44px",
                borderRadius: "10px",
                background: "var(--emerald-50)",
                color: "var(--emerald-800)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "1rem",
              }}>
                <Icon name="shieldCheck" size={22} />
              </div>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "0.5rem" }}>
                Direct Sponsoring Employers
              </h3>
              <p style={{ color: "var(--slate-600)", fontSize: "0.9rem", lineHeight: 1.6, margin: 0 }}>
                We connect you exclusively with verified corporate employers and healthcare trusts offering legitimate visa sponsorship and legal contracts.
              </p>
            </div>
          </div>

          {/* Registration CTA & Fee Information Box */}
          <div style={{
            background: "var(--slate-50)",
            border: "1px solid var(--slate-200)",
            borderRadius: "16px",
            padding: "2.5rem",
          }}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "2rem",
              alignItems: "center",
            }}>
              <div>
                <span className="eyebrow"><Icon name="creditCard" size={16} /> Transparent Fee Policy</span>
                <h3 style={{ fontSize: "1.6rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "0.75rem" }}>
                  Registration is Free — £300 Fee Applies at Stage 04
                </h3>
                <p style={{ color: "var(--slate-600)", fontSize: "0.9375rem", lineHeight: 1.6, marginBottom: "1.25rem" }}>
                  Creating your account, building your professional profile, and uploading your documents is 100% free. The £300 consultation/deployment fee is only requested once your profile is fully complete, unlocking your dedicated international CV enhancement, pre-interview screening, and active employer matchmaking.
                </p>
                <div style={{ display: "flex", gap: "1rem" }}>
                  <Link
                    to="/candidate/register"
                    onClick={() => setActiveRole("candidate")}
                    className="btn btn-gold"
                  >
                    Start Free Registration
                  </Link>
                  <Link to="/how-it-works" className="btn btn-outline-dark">
                    View 12-Stage Roadmap
                  </Link>
                </div>
              </div>

              <div style={{
                background: "#ffffff",
                border: "1px solid var(--slate-200)",
                borderRadius: "12px",
                padding: "1.5rem",
              }}>
                <h4 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "0.75rem", color: "var(--navy-900)" }}>
                  What You Need to Register:
                </h4>
                <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.5rem", fontSize: "0.875rem", color: "var(--slate-700)" }}>
                  <li style={{ display: "flex", gap: "0.5rem" }}><Icon name="check" size={16} color="var(--gold-600)" /> Valid International Passport or National ID</li>
                  <li style={{ display: "flex", gap: "0.5rem" }}><Icon name="check" size={16} color="var(--gold-600)" /> Current CV / Resume</li>
                  <li style={{ display: "flex", gap: "0.5rem" }}><Icon name="check" size={16} color="var(--gold-600)" /> Educational Degree or Vocational Certificates</li>
                  <li style={{ display: "flex", gap: "0.5rem" }}><Icon name="check" size={16} color="var(--gold-600)" /> Professional Licences (where applicable)</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
