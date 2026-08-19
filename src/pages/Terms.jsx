import React from "react";
import { COMPANY_INFO } from "../data";
import { Icon } from "../components/Icons";

export default function Terms() {
  return (
    <div>
      {/* Header */}
      <section style={{
        background: "linear-gradient(135deg, #060d19 0%, #0f2038 100%)",
        color: "#ffffff",
        padding: "4rem 0",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
      }}>
        <div className="container container-narrow">
          <span className="eyebrow eyebrow-dark"><Icon name="scale" size={16} /> Statutory Terms</span>
          <h1 style={{ fontSize: "2.5rem", fontWeight: 800, color: "#ffffff", marginBottom: "0.5rem" }}>
            Terms & Conditions & Service Policies
          </h1>
          <p style={{ fontSize: "1rem", color: "var(--slate-300)" }}>
            Effective: August 2026 · {COMPANY_INFO.name}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="section section-light">
        <div className="container container-narrow">
          <div className="card" style={{ padding: "2.5rem", fontSize: "0.95rem", lineHeight: 1.8, color: "var(--slate-700)" }}>
            
            <div style={{
              background: "rgba(207, 168, 78, 0.1)",
              border: "1px solid rgba(207, 168, 78, 0.3)",
              borderRadius: "10px",
              padding: "1.25rem 1.5rem",
              marginBottom: "2rem",
            }}>
              <h4 style={{ color: "var(--navy-950)", fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.5rem" }}>
                Important Summary Notice
              </h4>
              <p style={{ margin: 0, fontSize: "0.875rem", color: "var(--slate-800)" }}>
                By registering on this platform and utilizing the recruitment services of {COMPANY_INFO.name}, candidates and employers agree to the terms outlined below, including the £300 consultation/deployment fee policy and ethical non-guarantee disclosures.
              </p>
            </div>

            <h2 style={{ fontSize: "1.45rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "1rem" }}>
              1. Nature of Services Provided
            </h2>
            <p style={{ marginBottom: "1.5rem" }}>
              {COMPANY_INFO.name} provides international recruitment consultation, professional profile assessment, international CV enhancement, pre-interview screening, employer matching, interview coordination, offer management, visa documentation guidance, and deployment logistics support.
            </p>

            <h2 style={{ fontSize: "1.45rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "1rem" }}>
              2. £300 Consultation / Deployment Fee Policy
            </h2>
            <p style={{ marginBottom: "1rem" }}>
              Candidate account creation and profile registration is free of charge. Upon completion of the required candidate profile and document upload (Stage 03), a consultation/deployment fee of <strong>£300 (Three Hundred Pounds Sterling)</strong> is required before advancing to Stage 05 (International CV Enhancement) and subsequent screening stages.
            </p>
            <p style={{ marginBottom: "1rem" }}>
              <strong>What the £300 Fee Covers:</strong>
            </p>
            <ul style={{ paddingLeft: "1.5rem", marginBottom: "1.5rem" }}>
              <li>Comprehensive professional review by a named International Recruitment Consultant.</li>
              <li>Complete restructuring and keyword optimization of the candidate's CV for destination country ATS and corporate standards.</li>
              <li>Dedicated 1-on-1 pre-interview video screening session and feedback report.</li>
              <li>Field-specific technical competency assessment and grading rubric.</li>
              <li>Active presentation of candidate's verified profile to sponsoring employers.</li>
            </ul>
            <p style={{ marginBottom: "1.5rem" }}>
              <strong>Non-Refundable Condition:</strong> The £300 consultation/deployment fee covers professional labor and consultation services rendered upon receipt. It is strictly non-refundable once CV enhancement and review processes have commenced, subject to applicable statutory consumer regulations.
            </p>

            <h2 style={{ fontSize: "1.45rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "1rem" }}>
              3. Non-Guarantee Disclosures
            </h2>
            <p style={{ marginBottom: "1.5rem" }}>
              Payment of the consultation fee does <strong>NOT</strong> guarantee employment placement, job offer issuance, visa approval, work permit issuance, immigration clearance, or international deployment. Sponsoring employers retain sole independent discretion regarding hiring decisions. Visas, entry clearances, and residence permits remain under the sovereign authority of destination government immigration ministries (e.g. UK Home Office, IRCC Canada, German Ausländerbehörde, UAE MOHRE).
            </p>

            <h2 style={{ fontSize: "1.45rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "1rem" }}>
              4. Candidate Obligations & Authenticity of Records
            </h2>
            <p style={{ marginBottom: "1.5rem" }}>
              Candidates warrant that all academic degrees, professional council registrations, employment history, and identification documents submitted are authentic, valid, and unaltered. Any submission of fraudulent documentation or misrepresented credentials will result in immediate profile termination, blacklisting, and reporting to relevant statutory authorities without refund.
            </p>

            <h2 style={{ fontSize: "1.45rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "1rem" }}>
              5. Legal & Immigration Advice Referral
            </h2>
            <p style={{ marginBottom: "1.5rem" }}>
              OARL provides recruitment coordination and administrative documentation guidance. Where complex legal opinions or specialized statutory representation is required, cases are referred to or handled by appropriately qualified, regulated legal and immigration professionals.
            </p>

          </div>
        </div>
      </section>
    </div>
  );
}
