import React from "react";
import { Link } from "react-router-dom";
import { WHY_CHOOSE_US, COMPANY_INFO } from "../data";
import { Icon } from "../components/Icons";

export default function WhyChooseUs() {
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
          <span className="eyebrow eyebrow-dark"><Icon name="shieldCheck" size={16} /> Trust & Excellence</span>
          <h1 style={{ fontSize: "2.75rem", fontWeight: 800, color: "#ffffff", marginBottom: "1rem" }}>
            Why Choose OARL Global Recruitment
          </h1>
          <p style={{ fontSize: "1.125rem", color: "var(--slate-300)", maxWidth: "700px", lineHeight: 1.6 }}>
            Our foundational strengths: ethical international practices, structured screening, dedicated consultant support, and long-term partnership values.
          </p>
        </div>
      </section>

      {/* 9 Core Strengths Section */}
      <section className="section section-light">
        <div className="container">
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "2rem",
          }}>
            {WHY_CHOOSE_US.map((item, idx) => (
              <div key={idx} className="card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.25rem" }}>
                    <div style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "10px",
                      background: "var(--gold-100)",
                      color: "var(--gold-700)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}>
                      <Icon name="checkCircle" size={22} />
                    </div>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.8125rem", fontWeight: 800, color: "var(--slate-400)" }}>
                      #0{idx + 1}
                    </span>
                  </div>

                  <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--navy-950)", marginBottom: "0.75rem" }}>
                    {item.title}
                  </h3>

                  <p style={{ fontSize: "0.9375rem", color: "var(--slate-600)", lineHeight: 1.6, margin: 0 }}>
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transparency & Non-Guarantee Statement */}
      <section className="section section-dark">
        <div className="container container-narrow">
          <div style={{
            background: "rgba(15, 32, 56, 0.8)",
            border: "1px solid rgba(207, 168, 78, 0.3)",
            borderRadius: "16px",
            padding: "2.5rem",
            textAlign: "center",
          }}>
            <Icon name="shieldCheck" size={40} color="var(--gold-400)" style={{ margin: "0 auto 1.25rem auto" }} />
            <h2 style={{ color: "#ffffff", fontSize: "1.85rem", fontWeight: 800, marginBottom: "1rem" }}>
              Our Transparent Legal & Operational Policy
            </h2>
            <p style={{ color: "var(--slate-300)", fontSize: "0.95rem", lineHeight: 1.7, marginBottom: "1.75rem" }}>
              In strict accordance with international labor recruitment standards, OARL does not manufacture false placement statistics, unverified client numbers, or bogus guarantees. The required £300 fee covers candidate screening, international CV enhancement, and deployment facilitation. Employer hiring decisions and government visa grants remain independent statutory processes.
            </p>

            <div style={{ display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
              <Link to="/candidate/register" className="btn btn-gold">
                Register as a Candidate
              </Link>
              <Link to="/contact" className="btn btn-outline-white">
                Contact Recruitment Consultants
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
