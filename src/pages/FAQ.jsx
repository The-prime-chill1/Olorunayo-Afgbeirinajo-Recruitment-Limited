import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FAQS } from "../data";
import { Icon } from "../components/Icons";

export default function FAQ() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [openIdx, setOpenIdx] = useState(null);

  const categories = ["All", "General & Registration", "Payment & Terms", "CV Enhancement & Pre-Interview", "Assessment & Matching", "Immigration & Legal Support", "For Employers"];

  const filteredFaqs = FAQS.filter((faq) => {
    const matchesCat = selectedCategory === "All" || faq.category === selectedCategory;
    const matchesSearch = faq.q.toLowerCase().includes(search.toLowerCase()) ||
                          faq.a.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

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
          <span className="eyebrow eyebrow-dark"><Icon name="messageSquare" size={16} /> Help & Clarification</span>
          <h1 style={{ fontSize: "2.75rem", fontWeight: 800, color: "#ffffff", marginBottom: "1rem" }}>
            Frequently Asked Questions
          </h1>
          <p style={{ fontSize: "1.125rem", color: "var(--slate-300)", maxWidth: "700px", lineHeight: 1.6 }}>
            Clear, transparent answers regarding candidate registration, £300 consultation fees, CV enhancement, pre-interviews, and immigration support.
          </p>
        </div>
      </section>

      {/* Main FAQ Section */}
      <section className="section section-light">
        <div className="container container-narrow">
          
          {/* Search and Category Filter */}
          <div style={{ marginBottom: "2.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ position: "relative" }}>
              <Icon name="search" size={18} color="var(--slate-400)" style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)" }} />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search questions or keywords (e.g., £300 fee, visa, CV review)..."
                className="form-control"
                style={{ paddingLeft: "2.75rem" }}
              />
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`btn btn-sm ${selectedCategory === cat ? "btn-navy" : "btn-outline-dark"}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Accordion FAQ List */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {filteredFaqs.length === 0 ? (
              <div className="card" style={{ textAlign: "center", padding: "3rem" }}>
                <p style={{ color: "var(--slate-600)", margin: 0 }}>No matching questions found. Please contact our support team directly.</p>
              </div>
            ) : (
              filteredFaqs.map((faq, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div
                    key={idx}
                    className="card"
                    style={{
                      padding: "1.25rem 1.5rem",
                      cursor: "pointer",
                      borderColor: isOpen ? "var(--gold-400)" : "var(--slate-200)",
                      boxShadow: isOpen ? "var(--shadow-md)" : "var(--shadow-sm)",
                    }}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                        <span className="badge badge-navy" style={{ fontSize: "0.71875rem" }}>{faq.category}</span>
                        <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--navy-950)", margin: 0 }}>
                          {faq.q}
                        </h3>
                      </div>
                      <Icon name={isOpen ? "chevronDown" : "chevronRight"} size={18} color="var(--slate-500)" style={{ flexShrink: 0 }} />
                    </div>

                    {isOpen && (
                      <div style={{ marginTop: "1rem", paddingTop: "1rem", borderTop: "1px solid var(--slate-100)" }}>
                        <p style={{ fontSize: "0.9375rem", color: "var(--slate-700)", lineHeight: 1.7, margin: 0 }}>
                          {faq.a}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Still have questions? */}
          <div style={{
            marginTop: "3.5rem",
            background: "var(--slate-50)",
            border: "1px solid var(--slate-200)",
            borderRadius: "12px",
            padding: "2rem",
            textAlign: "center",
          }}>
            <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "0.5rem" }}>Have a Specific Question?</h3>
            <p style={{ color: "var(--slate-600)", fontSize: "0.9375rem", marginBottom: "1.25rem" }}>
              Our recruitment advisors and admissions desk are here to assist you with any questions.
            </p>
            <Link to="/contact" className="btn btn-gold">
              Contact Our Inquiries Desk
            </Link>
          </div>

        </div>
      </section>
    </div>
  );
}
