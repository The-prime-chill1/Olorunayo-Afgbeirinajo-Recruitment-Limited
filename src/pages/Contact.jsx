import React, { useState } from "react";
import { Link } from "react-router-dom";
import { COMPANY_INFO, SOCIAL_LINKS } from "../data";
import { Icon } from "../components/Icons";
import PageHero from "../components/PageHero";

const CONTACT_CHANNELS = [
  {
    icon: "mapPin",
    title: "Head Office Address",
    desc: COMPANY_INFO.address,
    actionText: "Get Directions on Google Maps",
    actionLink: "https://maps.google.com/?q=Lafiaji+Community+Orchid+Hotel+Road+Lekki+Ajah+Lagos+Nigeria",
    isExternal: true,
    badge: "Official Headquarters",
    badgeColor: "#38bdf8",
  },
  {
    icon: "messageSquare",
    title: "Instant WhatsApp Desk",
    desc: `${COMPANY_INFO.whatsapp} · Real-time candidate support & document verification`,
    actionText: "Chat on WhatsApp Now",
    actionLink: `https://wa.me/${COMPANY_INFO.whatsapp.replace(/[^0-9]/g, "")}`,
    isExternal: true,
    badge: "Fastest Response",
    badgeColor: "#22c55e",
  },
  {
    icon: "phone",
    title: "Direct Calling Helpline",
    desc: `${COMPANY_INFO.phone} · Mon–Fri, 08:00 – 18:00 GMT`,
    actionText: "Call Head Office Directly",
    actionLink: `tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`,
    isExternal: false,
    badge: "Voice Support",
    badgeColor: "#eab308",
  },
  {
    icon: "mail",
    title: "Official Email Inquiries",
    desc: `${COMPANY_INFO.supportEmail} · Monitored by Admissions & Legal Team`,
    actionText: "Send Official Email",
    actionLink: `mailto:${COMPANY_INFO.supportEmail}`,
    isExternal: false,
    badge: "Official Mail",
    badgeColor: "#a855f7",
  },
];

const CONTACT_FAQS = [
  {
    q: "How quickly does the team respond to inquiries?",
    a: "Our Admissions and Candidate Support teams respond to all submitted messages and emails within 1 business day (24 business hours). For instant assistance, please use our WhatsApp hotline.",
  },
  {
    q: "Can I schedule an in-person appointment at the Lagos office?",
    a: "Yes. In-person consultations are held at our head office at Lafiaji Community, Orchid Hotel Road, 2nd Toll Gate, Lekki-Ajah, Lagos. We recommend submitting an inquiry or calling ahead to schedule an appointment.",
  },
  {
    q: "What support is provided after paying the £300 consultation fee?",
    a: "Upon admin verification of your £300 fee payment receipt, you gain access to Stage 05 (International CV Enhancement), technical competency evaluation, employer matchmaking, and pre-interview preparation.",
  },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    inquiryType: "Candidate Application & Registration Inquiry",
    subject: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="contact-page">
      <PageHero
        eyebrow={<><Icon name="mail" size={15} /> Official Communication Channels</>}
        title="Contact Olorunayo Afgbeirinajo Recruitment"
        description="Connect directly with our admissions desk, corporate employer partnership team, or executive leadership. We are committed to prompt, transparent communication."
      />

      {/* ============================================================
          SECTION 1: QUICK ACTION CHANNELS
          ============================================================ */}
      <section style={{
        background: "#081426",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
        padding: "3.5rem 0",
      }}>
        <div className="container">
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1.5rem",
          }}>
            {CONTACT_CHANNELS.map((ch) => (
              <div
                key={ch.title}
                style={{
                  background: "rgba(15, 31, 56, 0.75)",
                  border: "1px solid rgba(255, 255, 255, 0.09)",
                  borderRadius: "14px",
                  padding: "1.5rem",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transition: "all 0.2s ease",
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
                    <div style={{
                      width: "42px",
                      height: "42px",
                      borderRadius: "10px",
                      background: "rgba(255, 255, 255, 0.06)",
                      color: ch.badgeColor,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}>
                      <Icon name={ch.icon} size={20} />
                    </div>
                    <span style={{
                      fontSize: "0.6875rem",
                      fontWeight: 700,
                      color: ch.badgeColor,
                      background: `${ch.badgeColor}18`,
                      padding: "0.2rem 0.5rem",
                      borderRadius: "6px",
                      border: `1px solid ${ch.badgeColor}33`,
                    }}>
                      {ch.badge}
                    </span>
                  </div>

                  <h3 style={{ color: "#ffffff", fontSize: "1.1rem", fontWeight: 700, marginBottom: "0.4rem" }}>
                    {ch.title}
                  </h3>
                  <p style={{ color: "#94a3b8", fontSize: "0.84375rem", lineHeight: 1.5, margin: "0 0 1.25rem 0" }}>
                    {ch.desc}
                  </p>
                </div>

                <a
                  href={ch.actionLink}
                  target={ch.isExternal ? "_blank" : undefined}
                  rel={ch.isExternal ? "noopener noreferrer" : undefined}
                  style={{
                    color: "#ffffff",
                    fontSize: "0.8125rem",
                    fontWeight: 600,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    textDecoration: "none",
                    borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                    paddingTop: "0.85rem",
                    transition: "color 0.15s ease",
                  }}
                >
                  <span>{ch.actionText}</span>
                  <Icon name="arrowRight" size={13} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION: OFFICIAL SOCIAL MEDIA & COMMUNITY CHANNELS
          ============================================================ */}
      <section style={{
        background: "linear-gradient(180deg, #081426 0%, #0c1c36 100%)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
        padding: "2.75rem 0",
      }}>
        <div className="container">
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1.25rem",
            marginBottom: "1.75rem",
          }}>
            <div>
              <span className="eyebrow" style={{ color: "#38bdf8", marginBottom: "0.25rem" }}>
                <Icon name="globe" size={14} /> Official Social Channels
              </span>
              <h3 style={{ color: "#ffffff", fontSize: "1.45rem", fontWeight: 800, margin: 0 }}>
                Connect With Us On Social Media
              </h3>
            </div>
            <p style={{ color: "#94a3b8", fontSize: "0.875rem", margin: 0, maxWidth: "480px" }}>
              Stay updated with daily international vacancy alerts, visa guidance briefings, and candidate success stories on our verified platforms.
            </p>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1rem",
          }}>
            {SOCIAL_LINKS.map((soc) => (
              <a
                key={soc.platform}
                href={soc.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: "rgba(15, 31, 56, 0.6)",
                  border: "1px solid rgba(255, 255, 255, 0.09)",
                  borderRadius: "12px",
                  padding: "1.1rem 1.25rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.85rem",
                  textDecoration: "none",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-3px)";
                  e.currentTarget.style.borderColor = soc.color;
                  e.currentTarget.style.background = "rgba(15, 31, 56, 0.9)";
                  e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.09)";
                  e.currentTarget.style.background = "rgba(15, 31, 56, 0.6)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "10px",
                  background: "rgba(255, 255, 255, 0.06)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: soc.color,
                  flexShrink: 0,
                }}>
                  <Icon name={soc.icon} size={18} color={soc.color} />
                </div>
                <div style={{ overflow: "hidden" }}>
                  <div style={{ color: "#ffffff", fontWeight: 700, fontSize: "0.9375rem", lineHeight: 1.2 }}>
                    {soc.platform}
                  </div>
                  <div style={{ color: "#94a3b8", fontSize: "0.78125rem", marginTop: "0.15rem", textOverflow: "ellipsis", overflow: "hidden", whiteSpace: "nowrap" }}>
                    {soc.handle}
                  </div>
                </div>
                <div style={{ marginLeft: "auto", color: "#64748b" }}>
                  <Icon name="externalLink" size={13} />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 2: MAIN CONTACT FORM & EXECUTIVE OVERSIGHT
          ============================================================ */}
      <section className="section section-dark" style={{ padding: "5rem 0" }}>
        <div className="container">
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
            gap: "3.5rem",
            alignItems: "start",
          }}>

            {/* Left: Office Summary & Leadership */}
            <div>
              <span className="eyebrow"><Icon name="building" size={15} /> Official Presence</span>
              <h2 style={{ fontSize: "2.25rem", fontWeight: 800, color: "#ffffff", lineHeight: 1.25, margin: "0.5rem 0 1.25rem 0" }}>
                Headquarters & Global Inquiry Operations
              </h2>
              <p style={{ color: "#cbd5e1", fontSize: "0.9375rem", lineHeight: 1.6, marginBottom: "2rem" }}>
                Whether you are an aspiring candidate preparing for international career placement or an overseas employer seeking vetted African talent, our advisory team is at your service.
              </p>

              {/* Leadership Oversight Card */}
              <div style={{
                background: "linear-gradient(135deg, rgba(16, 42, 77, 0.7) 0%, rgba(6, 20, 38, 0.9) 100%)",
                border: "1px solid rgba(207, 168, 78, 0.35)",
                borderRadius: "16px",
                padding: "1.75rem",
                marginBottom: "2rem",
                boxShadow: "0 12px 36px rgba(0,0,0,0.35)",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
                  <Icon name="shieldCheck" size={22} color="var(--gold-400, #cfa84e)" />
                  <h4 style={{ color: "#ffffff", fontSize: "1.05rem", fontWeight: 700, margin: 0 }}>
                    Executive Governance & Oversight
                  </h4>
                </div>
                <p style={{ color: "#cbd5e1", fontSize: "0.84375rem", lineHeight: 1.65, margin: "0 0 1rem 0" }}>
                  Under the personal leadership of <strong>{COMPANY_INFO.founder.name}</strong> ({COMPANY_INFO.founder.role}), every candidate application, feedback ticket, and corporate partner query is handled with strict accountability and transparency.
                </p>
                <div style={{ fontSize: "0.75rem", color: "var(--gold-400, #cfa84e)", fontWeight: 600 }}>
                  Vision: {COMPANY_INFO.vision}
                </div>
              </div>

              {/* Quick Contact Checklist */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#cbd5e1", fontSize: "0.84375rem" }}>
                  <Icon name="checkCircle" size={16} color="#22c55e" />
                  <span>All inquiries assigned a tracking reference upon submission</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#cbd5e1", fontSize: "0.84375rem" }}>
                  <Icon name="checkCircle" size={16} color="#22c55e" />
                  <span>Official correspondence conducted exclusively via registered channels</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#cbd5e1", fontSize: "0.84375rem" }}>
                  <Icon name="checkCircle" size={16} color="#22c55e" />
                  <span>Transparent review of the £300 consultation and assessment fee</span>
                </div>
              </div>
            </div>

            {/* Right: Modern Contact Form */}
            <div style={{
              background: "linear-gradient(145deg, rgba(15, 31, 56, 0.95) 0%, rgba(6, 18, 36, 0.98) 100%)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              borderRadius: "20px",
              padding: "2.5rem 2rem",
              boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
            }}>
              <span className="eyebrow"><Icon name="messageSquare" size={15} /> Secure Communication</span>
              <h2 style={{ fontSize: "1.65rem", fontWeight: 800, color: "#ffffff", margin: "0.25rem 0 1.5rem 0" }}>
                Send an Official Message
              </h2>

              {submitted ? (
                <div style={{
                  background: "rgba(34, 197, 94, 0.12)",
                  border: "1px solid rgba(34, 197, 94, 0.35)",
                  borderRadius: "14px",
                  padding: "2.5rem 1.5rem",
                  textAlign: "center",
                }}>
                  <div style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "50%",
                    background: "rgba(34, 197, 94, 0.2)",
                    color: "#4ade80",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 1.25rem auto",
                  }}>
                    <Icon name="checkCircle" size={32} />
                  </div>
                  <h4 style={{ fontSize: "1.25rem", fontWeight: 800, color: "#ffffff", marginBottom: "0.5rem" }}>
                    Inquiry Submitted Successfully
                  </h4>
                  <p style={{ fontSize: "0.875rem", color: "#cbd5e1", margin: "0 0 1.5rem 0", lineHeight: 1.6 }}>
                    Thank you, <strong style={{ color: "#ffffff" }}>{formData.fullName}</strong>. Your message has been routed to the <em>{formData.inquiryType}</em> desk. We will respond to <strong>{formData.email}</strong> within 1 business day.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: "",
                        email: "",
                        phone: "",
                        inquiryType: "Candidate Application & Registration Inquiry",
                        subject: "",
                        message: "",
                      });
                    }}
                    className="btn btn-gold btn-sm"
                  >
                    Submit Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.15rem" }}>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label" style={{ color: "#cbd5e1", fontSize: "0.8125rem", fontWeight: 600, marginBottom: "0.35rem", display: "block" }}>
                      Full Legal Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="form-control"
                      placeholder="e.g. Samuel Adeleke"
                      style={{
                        width: "100%",
                        background: "rgba(255, 255, 255, 0.06)",
                        border: "1px solid rgba(255, 255, 255, 0.15)",
                        borderRadius: "10px",
                        padding: "0.75rem 1rem",
                        color: "#ffffff",
                        fontSize: "0.875rem",
                        outline: "none",
                      }}
                    />
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label" style={{ color: "#cbd5e1", fontSize: "0.8125rem", fontWeight: 600, marginBottom: "0.35rem", display: "block" }}>
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="form-control"
                        placeholder="you@example.com"
                        style={{
                          width: "100%",
                          background: "rgba(255, 255, 255, 0.06)",
                          border: "1px solid rgba(255, 255, 255, 0.15)",
                          borderRadius: "10px",
                          padding: "0.75rem 1rem",
                          color: "#ffffff",
                          fontSize: "0.875rem",
                          outline: "none",
                        }}
                      />
                    </div>
                    <div className="form-group" style={{ margin: 0 }}>
                      <label className="form-label" style={{ color: "#cbd5e1", fontSize: "0.8125rem", fontWeight: 600, marginBottom: "0.35rem", display: "block" }}>
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="form-control"
                        placeholder="+234..."
                        style={{
                          width: "100%",
                          background: "rgba(255, 255, 255, 0.06)",
                          border: "1px solid rgba(255, 255, 255, 0.15)",
                          borderRadius: "10px",
                          padding: "0.75rem 1rem",
                          color: "#ffffff",
                          fontSize: "0.875rem",
                          outline: "none",
                        }}
                      />
                    </div>
                  </div>

                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label" style={{ color: "#cbd5e1", fontSize: "0.8125rem", fontWeight: 600, marginBottom: "0.35rem", display: "block" }}>
                      Inquiry Department *
                    </label>
                    <select
                      value={formData.inquiryType}
                      onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                      className="form-control form-select"
                      style={{
                        width: "100%",
                        background: "#0d1b30",
                        border: "1px solid rgba(255, 255, 255, 0.15)",
                        borderRadius: "10px",
                        padding: "0.75rem 1rem",
                        color: "#ffffff",
                        fontSize: "0.875rem",
                        outline: "none",
                      }}
                    >
                      <option>Candidate Application & Registration Inquiry</option>
                      <option>£300 Consultation & Assessment Fee Support</option>
                      <option>Employer Talent Sourcing Partnership</option>
                      <option>International CV Enhancement Assistance</option>
                      <option>General Executive & Legal Consultation</option>
                    </select>
                  </div>

                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label" style={{ color: "#cbd5e1", fontSize: "0.8125rem", fontWeight: 600, marginBottom: "0.35rem", display: "block" }}>
                      Subject *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="form-control"
                      placeholder="Brief summary of your inquiry..."
                      style={{
                        width: "100%",
                        background: "rgba(255, 255, 255, 0.06)",
                        border: "1px solid rgba(255, 255, 255, 0.15)",
                        borderRadius: "10px",
                        padding: "0.75rem 1rem",
                        color: "#ffffff",
                        fontSize: "0.875rem",
                        outline: "none",
                      }}
                    />
                  </div>

                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label" style={{ color: "#cbd5e1", fontSize: "0.8125rem", fontWeight: 600, marginBottom: "0.35rem", display: "block" }}>
                      Detailed Message *
                    </label>
                    <textarea
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="form-control"
                      placeholder="Please provide complete details regarding your query..."
                      rows="4"
                      style={{
                        width: "100%",
                        background: "rgba(255, 255, 255, 0.06)",
                        border: "1px solid rgba(255, 255, 255, 0.15)",
                        borderRadius: "10px",
                        padding: "0.75rem 1rem",
                        color: "#ffffff",
                        fontSize: "0.875rem",
                        outline: "none",
                        resize: "vertical",
                      }}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-gold w-full"
                    style={{
                      marginTop: "0.5rem",
                      padding: "0.85rem",
                      fontWeight: 700,
                      justifyContent: "center",
                    }}
                  >
                    <Icon name="mail" size={16} />
                    <span>Submit Inquiry to OARL Desk</span>
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 3: CONTACT FAQS
          ============================================================ */}
      <section className="section section-light" style={{ padding: "4.5rem 0" }}>
        <div className="container container-narrow">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span className="eyebrow eyebrow-dark"><Icon name="helpCircle" size={15} /> Quick Answers</span>
            <h2 style={{ fontSize: "2rem", fontWeight: 800, color: "var(--navy-950)", margin: "0.5rem 0 0.75rem 0" }}>
              Frequently Asked Communication Questions
            </h2>
            <p style={{ color: "var(--slate-600)", fontSize: "0.9375rem" }}>
              Quick guidance for candidate and corporate correspondence.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {CONTACT_FAQS.map((faq, i) => (
              <div
                key={i}
                className="card"
                style={{
                  padding: "1.75rem",
                  borderRadius: "14px",
                }}
              >
                <h4 style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--navy-950)", marginBottom: "0.5rem" }}>
                  {faq.q}
                </h4>
                <p style={{ color: "var(--slate-600)", fontSize: "0.875rem", lineHeight: 1.6, margin: 0 }}>
                  {faq.a}
                </p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <Link to="/faq" className="btn btn-sm btn-outline-dark">
              <span>View Full Knowledge Base & FAQs</span>
              <Icon name="arrowRight" size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
