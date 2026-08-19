import React from "react";
import { COMPANY_INFO } from "../data";
import { Icon } from "../components/Icons";

export default function Privacy() {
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
          <span className="eyebrow eyebrow-dark"><Icon name="shieldCheck" size={16} /> Legal & Compliance</span>
          <h1 style={{ fontSize: "2.5rem", fontWeight: 800, color: "#ffffff", marginBottom: "0.5rem" }}>
            Privacy Policy & Data Protection Notice
          </h1>
          <p style={{ fontSize: "1rem", color: "var(--slate-300)" }}>
            Last Updated: August 2026 · {COMPANY_INFO.name}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section section-light">
        <div className="container container-narrow">
          <div className="card" style={{ padding: "2.5rem", fontSize: "0.95rem", lineHeight: 1.8, color: "var(--slate-700)" }}>
            
            <h2 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "1rem" }}>
              1. Introduction & Scope
            </h2>
            <p style={{ marginBottom: "1.5rem" }}>
              <strong>{COMPANY_INFO.name}</strong> ("OARL", "we", "our", or "us") is committed to protecting the privacy, confidentiality, and security of personal data entrusted to us by candidates, employers, and visitors. This Privacy Policy details how we collect, process, store, and safeguard your information in accordance with applicable data protection laws.
            </p>

            <h2 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "1rem" }}>
              2. Personal Data We Collect
            </h2>
            <p style={{ marginBottom: "1rem" }}>
              To facilitate international recruitment, pre-interviews, assessments, and deployment workflows, we collect the following categories of data:
            </p>
            <ul style={{ paddingLeft: "1.5rem", marginBottom: "1.5rem" }}>
              <li><strong>Identification Data:</strong> Full legal name, date of birth, gender, nationality, passport details.</li>
              <li><strong>Contact Information:</strong> Email address, telephone number, residential address.</li>
              <li><strong>Professional & Educational Records:</strong> CV, work history, degree certificates, professional licences, language test scores (OET, IELTS), and references.</li>
              <li><strong>Assessment & Pre-Interview Data:</strong> Competency ratings, technical scores, and recruiter evaluation notes.</li>
              <li><strong>Financial & Transaction Records:</strong> Transaction references, payment dates, and verification statuses for the £300 consultation fee (we do NOT store raw credit/debit card numbers).</li>
            </ul>

            <h2 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "1rem" }}>
              3. Purpose of Processing
            </h2>
            <p style={{ marginBottom: "1.5rem" }}>
              We process candidate data solely for legitimate recruitment objectives: assessing suitability for vacancies, performing international CV enhancement, arranging pre-interviews, presenting verified shortlists to prospective sponsoring employers, and facilitating Certificate of Sponsorship / work visa guidance.
            </p>

            <h2 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "1rem" }}>
              4. Document Storage & Security
            </h2>
            <p style={{ marginBottom: "1.5rem" }}>
              All uploaded candidate documents (passports, degree certificates, licences) are stored securely in encrypted vaults with strict role-based access control. Candidate documents are never indexed publicly or made accessible via predictable URLs.
            </p>

            <h2 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "1rem" }}>
              5. Data Sharing with Third Parties
            </h2>
            <p style={{ marginBottom: "1.5rem" }}>
              We share candidate profiles only with vetted employers holding legitimate vacancies and, where required, with regulated immigration professionals handling authorized visa documentation. We never sell or lease candidate data to third-party marketing brokers.
            </p>

            <h2 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "1rem" }}>
              6. Candidate Data Rights
            </h2>
            <p style={{ marginBottom: "1.5rem" }}>
              You have the right to request access to your stored personal data, correct inaccurate details, request data deletion upon completion of recruitment processes, or withdraw consent. Contact our Data Protection Officer at: <strong>{COMPANY_INFO.supportEmail}</strong>.
            </p>

          </div>
        </div>
      </section>
    </div>
  );
}
