import React, { useState } from "react";
import { Link } from "react-router-dom";
import { COMPANY_INFO, COUNTRIES, WHY_CHOOSE_US, BRAND_PILLARS, FLYER_KEY_SERVICES, FLYER_INDUSTRIES } from "../data";
import { Icon } from "../components/Icons";
import { usePlatform } from "../context/PlatformContext";

// High-resolution image assets for global recruitment & hero visual
const heroStudent = "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80";
const teamCollaborate = "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80";
const pathwayUiUx = "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=600&q=80";
const pathwayReact = "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80";
const pathwayMarketing = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80";



export default function Home() {
  const { setActiveRole } = usePlatform();
  const [emailSubscribed, setEmailSubscribed] = useState(false);
  const [subscriberEmail, setSubscriberEmail] = useState("");


  const handleSubscribe = (e) => {
    e.preventDefault();
    if (subscriberEmail) {
      setEmailSubscribed(true);
      setTimeout(() => setEmailSubscribed(false), 4000);
      setSubscriberEmail("");
    }
  };

  // High-demand International Recommended Jobs focusing on Healthcare, Nursing & Global Shortage Professions
  const RECOMMENDED_JOBS = [
    {
      id: "rec-1",
      company: "St. Jude Healthcare NHS Trust",
      avatarColor: "#0284c7",
      role: "Registered Staff Nurse (Med-Surg / Adult)",
      desc: "Compassionate bedside care, patient assessment, and medication administration with full UK Certificate of Sponsorship (CoS) & OSCE support.",
      tags: ["NHS Band 5", "Nursing", "CoS Visa", "United Kingdom"],
      location: "Manchester, UK",
      salary: "£32,000 - £38,500",
      type: "Full Time Permanent",
      field: "Healthcare & Medical",
    },
    {
      id: "rec-2",
      company: "Maple Ridge Health Communities",
      avatarColor: "#16a34a",
      role: "Senior Care Specialist & Health Lead",
      desc: "Leading daily clinical care and assisted living support for senior residents. LMIA work permit support with provincial nomination pathway.",
      tags: ["LMIA Approved", "Elderly Care", "Health Science", "Canada"],
      location: "Calgary, Canada",
      salary: "$58,000 - $68,000 CAD",
      type: "Full Time Permanent",
      field: "Healthcare & Medical",
    },
    {
      id: "rec-3",
      company: "Melbourne Regional Health Authority",
      avatarColor: "#dc2626",
      role: "Critical Care & ICU Specialist Nurse",
      desc: "Intensive care monitoring and advanced life support nursing. Subclass 482 Visa sponsorship with relocation flight allowance.",
      tags: ["ICU / Critical", "AHPRA Eligible", "Subclass 482", "Australia"],
      location: "Melbourne, Australia",
      salary: "$82,000 - $96,000 AUD",
      type: "Full Time Permanent",
      field: "Healthcare & Medical",
    },
    {
      id: "rec-4",
      company: "Dublin Central University Hospital",
      avatarColor: "#7c3aed",
      role: "Clinical Pharmacist & Dispensary Lead",
      desc: "Inpatient prescription validation, clinical drug safety audits, and patient pharmacology consultations in a leading teaching hospital.",
      tags: ["PSI Registered", "Clinical Pharma", "Critical Skills", "Ireland"],
      location: "Dublin, Ireland",
      salary: "€54,000 - €66,000 EUR",
      type: "Full Time Permanent",
      field: "Healthcare & Medical",
    },
    {
      id: "rec-5",
      company: "NorthWest Diagnostic Laboratories",
      avatarColor: "#059669",
      role: "Medical Laboratory Scientist (Hematology)",
      desc: "Diagnostic pathology testing, blood grouping, and laboratory quality control with HCPC registration guidance.",
      tags: ["HCPC Eligible", "Pathology", "Skilled Worker", "United Kingdom"],
      location: "Leeds, UK",
      salary: "£36,000 - £44,000",
      type: "Full Time Permanent",
      field: "Healthcare & Medical",
    },
    {
      id: "rec-6",
      company: "Auckland Regional Health Board",
      avatarColor: "#ea580c",
      role: "Physiotherapist & Rehabilitation Specialist",
      desc: "Post-operative orthopedic rehabilitation and musculoskeletal physical therapy under New Zealand Green List fast-track residency.",
      tags: ["Physiotherapy", "Green List Visa", "Healthcare", "New Zealand"],
      location: "Auckland, New Zealand",
      salary: "$75,000 - $88,000 NZD",
      type: "Full Time Permanent",
      field: "Healthcare & Medical",
    },
  ];

  // 4 Trending Courses matching mockup cards
  const TRENDING_COURSES = [
    {
      id: "course-1",
      image: pathwayUiUx,
      category: "Design",
      modules: "12 Modules • 24 hours",
      rating: "4.9 (1,240)",
      title: "Advanced UI/UX Design MasterClass",
      instructor: "By Sarah Rodriguez",
    },
    {
      id: "course-2",
      image: pathwayReact,
      category: "Development",
      modules: "15 Modules • 30 hours",
      rating: "4.8 (850)",
      title: "Mastering React and TypeScript",
      instructor: "By David Chen",
    },
    {
      id: "course-3",
      image: pathwayMarketing,
      category: "Marketing",
      modules: "8 Modules • 18 hours",
      rating: "4.9 (3,290)",
      title: "Digital Marketing Certification",
      instructor: "By Elena Rodriguez",
    },
    {
      id: "course-4",
      image: pathwayUiUx,
      category: "CyberSecurity",
      modules: "18 Modules • 35 hours",
      rating: "4.9 (2,100)",
      title: "Cybersecurity Fundamentals",
      instructor: "By Bill Joshua",
    },
  ];

  return (
    <div style={{ background: "#ffffff", color: "#1e293b", overflowX: "hidden" }}>

      {/* =========================================================================
          1. HERO SECTION (Empower Your Global Career, Work Worldwide)
          ========================================================================= */}
      <section style={{
        position: "relative",
        background: "linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)",
        padding: "4.5rem 0 5.5rem 0",
        overflow: "hidden",
      }}>
        {/* Subtle background glow effect */}
        <div style={{
          position: "absolute",
          top: "10%",
          right: "5%",
          width: "450px",
          height: "450px",
          background: "radial-gradient(circle, rgba(132, 204, 22, 0.12) 0%, rgba(59, 130, 246, 0.08) 50%, transparent 70%)",
          borderRadius: "50%",
          filter: "blur(60px)",
          pointerEvents: "none",
          zIndex: 0,
        }} />

        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="hero-layout-grid">

            {/* Left Content — Official Flyer Branding */}
            <div>
              {/* Trust Badge */}
              <div style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                background: "#f0fdf4",
                border: "1px solid #bbf7d0",
                padding: "0.4rem 1rem",
                borderRadius: "9999px",
                marginBottom: "1.25rem",
              }}>
                <Icon name="award" size={16} color="#16a34a" />
                <span style={{ fontSize: "0.8125rem", fontWeight: 800, color: "#15803d", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                  Global Opportunities • Brighter Tomorrows
                </span>
              </div>

              <h1 style={{
                fontSize: "clamp(2.4rem, 4.5vw, 3.85rem)",
                fontWeight: 900,
                color: "#0f172a",
                lineHeight: 1.12,
                letterSpacing: "-0.03em",
                margin: "0 0 1.25rem 0",
              }}>
                GLOBAL RECRUITMENT<br />
                <span style={{
                  color: "#65a30d",
                  display: "inline-block",
                }}>
                  SOLUTIONS.
                </span>
              </h1>

              <p style={{
                fontSize: "1.0625rem",
                color: "#475569",
                lineHeight: 1.7,
                marginBottom: "1.75rem",
                maxWidth: "540px",
              }}>
                We connect skilled and qualified professionals with reputable employers worldwide, delivering reliable, ethical and professional recruitment solutions that build a stronger workforce and a better future.
              </p>

              {/* Action Buttons: Vibrant Leafy Green Pill + Deep Midnight Navy Pill */}
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
                <Link
                  to="/jobs"
                  style={{
                    background: "#65a30d",
                    color: "#ffffff",
                    fontWeight: 800,
                    fontSize: "0.95rem",
                    padding: "0.9rem 2.25rem",
                    borderRadius: "9999px",
                    boxShadow: "0 8px 24px rgba(101, 163, 13, 0.35)",
                    transition: "all 0.2s ease",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.6rem",
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "#558b0b"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "#65a30d"; }}
                >
                  <Icon name="search" size={17} />
                  Explore Global Vacancies
                </Link>

                <Link
                  to="/candidate/register"
                  onClick={() => setActiveRole("candidate")}
                  style={{
                    background: "#0f172a",
                    color: "#ffffff",
                    fontWeight: 800,
                    fontSize: "0.95rem",
                    padding: "0.9rem 2.25rem",
                    borderRadius: "9999px",
                    boxShadow: "0 8px 24px rgba(15, 23, 42, 0.25)",
                    transition: "all 0.2s ease",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.6rem",
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "#1e293b"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "#0f172a"; }}
                >
                  <Icon name="globe" size={17} />
                  Start 12-Stage Pathway
                </Link>
              </div>

              {/* Micro Trust Proof */}
              <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", flexWrap: "wrap", fontSize: "0.8125rem", color: "#475569" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                  <Icon name="checkCircle" size={16} color="#16a34a" /> 100% Ethical Recruitment
                </span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                  <Icon name="checkCircle" size={16} color="#16a34a" /> Visa &amp; Immigration Guidance
                </span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                  <Icon name="checkCircle" size={16} color="#16a34a" /> Verified Sponsoring Employers
                </span>
              </div>
            </div>

            {/* Right Visual: Global Flags & Globe Showcase */}
            <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
              
              {/* Decorative Glowing Rings */}
              <div style={{
                position: "absolute",
                top: "-20px",
                right: "-10px",
                width: "160px",
                height: "160px",
                borderRadius: "50%",
                border: "4px solid rgba(132, 204, 22, 0.4)",
                zIndex: 1,
                pointerEvents: "none",
              }} />
              
              <div style={{
                position: "absolute",
                bottom: "-15px",
                left: "-15px",
                width: "100px",
                height: "100px",
                borderRadius: "50%",
                border: "3px dashed rgba(59, 130, 246, 0.3)",
                zIndex: 1,
                pointerEvents: "none",
              }} />

              {/* Main Photo Container with Glassmorphism Border */}
              <div style={{
                position: "relative",
                borderRadius: "32px",
                overflow: "hidden",
                boxShadow: "0 25px 60px -15px rgba(15, 23, 42, 0.25), 0 0 0 1px rgba(15, 23, 42, 0.08)",
                maxWidth: "500px",
                width: "100%",
                zIndex: 2,
                background: "#ffffff",
              }}>
                <img
                  src={heroStudent}
                  alt="International Flags and Global Recruitment Pathways"
                  style={{
                    width: "100%",
                    height: "460px",
                    objectFit: "cover",
                    objectPosition: "center",
                    display: "block",
                    transform: "scale(1.01)",
                    transition: "transform 0.5s ease",
                  }}
                />

                {/* Subtle gradient overlay at bottom for depth */}
                <div style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(180deg, transparent 65%, rgba(15, 23, 42, 0.45) 100%)",
                  pointerEvents: "none",
                }} />

                {/* Bottom Card Inside Image */}
                <div style={{
                  position: "absolute",
                  bottom: "1rem",
                  left: "1rem",
                  right: "1rem",
                  background: "rgba(255, 255, 255, 0.92)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  borderRadius: "16px",
                  padding: "0.75rem 1rem",
                  border: "1px solid rgba(255, 255, 255, 0.6)",
                  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  zIndex: 3,
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                    <div style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "10px",
                      background: "linear-gradient(135deg, #84cc16 0%, #65a30d 100%)",
                      color: "#ffffff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}>
                      <Icon name="globe" size={20} />
                    </div>
                    <div>
                      <strong style={{ fontSize: "0.875rem", color: "#0f172a", display: "block" }}>
                        Global Mobility Network
                      </strong>
                      <span style={{ fontSize: "0.75rem", color: "#64748b" }}>
                        UK · Canada · USA · EU · Aus
                      </span>
                    </div>
                  </div>
                  <Link
                    to="/global-opportunities"
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      color: "#65a30d",
                      background: "rgba(132, 204, 22, 0.15)",
                      padding: "0.35rem 0.75rem",
                      borderRadius: "8px",
                      textDecoration: "none",
                    }}
                  >
                    View 50+ Countries &rarr;
                  </Link>
                </div>
              </div>

              {/* Floating Badge Top-Right: 50+ Global Destinations */}
              <div style={{
                position: "absolute",
                top: "10%",
                right: "-5%",
                background: "rgba(255, 255, 255, 0.95)",
                backdropFilter: "blur(10px)",
                padding: "0.65rem 1.1rem",
                borderRadius: "9999px",
                boxShadow: "0 12px 32px rgba(0, 0, 0, 0.14)",
                border: "1px solid rgba(226, 232, 240, 0.8)",
                display: "flex",
                alignItems: "center",
                gap: "0.6rem",
                zIndex: 4,
                animation: "pulse 3s ease-in-out infinite",
              }}>
                <div style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  background: "#dcfce7",
                  color: "#16a34a",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                  <Icon name="award" size={18} />
                </div>
                <div>
                  <strong style={{ fontSize: "0.9375rem", color: "#0f172a", display: "block", lineHeight: 1.1 }}>50+</strong>
                  <span style={{ fontSize: "0.6875rem", color: "#64748b", fontWeight: 600 }}>Destination Countries</span>
                </div>
              </div>

              {/* Floating Badge Bottom-Left: 10,000+ Active Vacancies */}
              <div style={{
                position: "absolute",
                top: "45%",
                left: "-6%",
                background: "rgba(255, 255, 255, 0.95)",
                backdropFilter: "blur(10px)",
                padding: "0.65rem 1.1rem",
                borderRadius: "9999px",
                boxShadow: "0 12px 32px rgba(0, 0, 0, 0.14)",
                border: "1px solid rgba(226, 232, 240, 0.8)",
                display: "flex",
                alignItems: "center",
                gap: "0.6rem",
                zIndex: 4,
              }}>
                <div style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  background: "#fef3c7",
                  color: "#d97706",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                  <Icon name="briefcase" size={18} />
                </div>
                <div>
                  <strong style={{ fontSize: "0.9375rem", color: "#0f172a", display: "block", lineHeight: 1.1 }}>10,000+</strong>
                  <span style={{ fontSize: "0.6875rem", color: "#64748b", fontWeight: 600 }}>Verified Global Jobs</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          1B. OFFICIAL BRAND PILLARS (DIRECT FROM FLYER)
          ========================================================================= */}
      <section style={{
        background: "linear-gradient(135deg, #002e23 0%, #00382B 50%, #034837 100%)",
        borderTop: "3px solid #D4AF37",
        borderBottom: "1px solid rgba(212, 175, 55, 0.3)",
        padding: "3.5rem 0",
        position: "relative",
        boxShadow: "inset 0 10px 30px rgba(0,0,0,0.3)",
      }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <span style={{
              display: "inline-block",
              color: "#F3C644",
              fontWeight: 800,
              fontSize: "0.8125rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              marginBottom: "0.4rem",
            }}>
              Core Tenets of Our Global Mission
            </span>
            <h2 style={{
              color: "#ffffff",
              fontSize: "clamp(1.5rem, 3vw, 2.1rem)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              margin: 0,
            }}>
              Built on Excellence, Trust &amp; Verified Results
            </h2>
          </div>

          <div className="brand-pillars-grid">
            {BRAND_PILLARS.map((p) => (
              <div
                key={p.title}
                style={{
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(212, 175, 55, 0.35)",
                  borderRadius: "18px",
                  padding: "1.75rem 1.25rem",
                  textAlign: "center",
                  transition: "all 0.25s ease",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.borderColor = "#F3C644";
                  e.currentTarget.style.background = "rgba(212, 175, 55, 0.12)";
                  e.currentTarget.style.boxShadow = "0 12px 30px rgba(0, 0, 0, 0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.borderColor = "rgba(212, 175, 55, 0.35)";
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {/* Circular Gold Crest Badge */}
                <div style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #F3C644 0%, #D4AF37 50%, #996515 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#00281F",
                  marginBottom: "1rem",
                  boxShadow: "0 0 20px rgba(212, 175, 55, 0.45)",
                  border: "2px solid #ffffff",
                }}>
                  <Icon name={p.icon} size={28} />
                </div>
                <h3 style={{
                  color: "#ffffff",
                  fontSize: "0.95rem",
                  fontWeight: 800,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  marginBottom: "0.5rem",
                }}>
                  {p.title}
                </h3>
                <p style={{
                  color: "#cbd5e1",
                  fontSize: "0.8125rem",
                  lineHeight: 1.5,
                  margin: 0,
                }}>
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          1C. OFFICIAL OPERATIONAL SCOPE: KEY SERVICES & SECTORS WE RECRUIT FOR
          ========================================================================= */}
      <section style={{
        background: "#081320",
        padding: "5rem 0",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
      }}>
        <div className="container">
          {/* Section Header */}
          <div style={{ textAlign: "center", maxWidth: "800px", margin: "0 auto 3.5rem auto" }}>
            <span style={{
              color: "#F3C644",
              fontWeight: 800,
              fontSize: "0.85rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              marginBottom: "0.6rem",
            }}>
              <Icon name="checkCircle" size={16} /> Official Operational Scope
            </span>
            <h2 style={{
              color: "#ffffff",
              fontSize: "clamp(1.85rem, 3.5vw, 2.5rem)",
              fontWeight: 800,
              lineHeight: 1.25,
              marginBottom: "1rem",
              letterSpacing: "-0.02em",
            }}>
              Comprehensive Key Services &amp; Global Industries
            </h2>
            <p style={{ color: "#94a3b8", fontSize: "0.95rem", lineHeight: 1.6, margin: 0 }}>
              From personalized candidate assessment to international contract facilitation and deployment, we uphold international benchmarks every step of the way.
            </p>
          </div>

          <div className="operational-scope-grid">

            {/* Column 1: KEY SERVICES (7 Key Services from Official Flyer) */}
            <div style={{
              background: "rgba(15, 31, 56, 0.75)",
              border: "1px solid rgba(212, 175, 55, 0.3)",
              borderRadius: "20px",
              padding: "2.25rem",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxShadow: "0 15px 35px rgba(0, 0, 0, 0.35)",
            }}>
              <div>
                <div style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.6rem",
                  background: "linear-gradient(135deg, #00382B 0%, #054B3A 100%)",
                  color: "#F3C644",
                  padding: "0.4rem 1rem",
                  borderRadius: "30px",
                  fontWeight: 800,
                  fontSize: "0.875rem",
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  marginBottom: "1.5rem",
                  border: "1px solid rgba(212, 175, 55, 0.4)",
                }}>
                  <Icon name="briefcase" size={16} />
                  <span>Key Services</span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
                  {FLYER_KEY_SERVICES.map((srv, idx) => (
                    <div
                      key={srv.name}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "0.85rem",
                        paddingBottom: idx !== FLYER_KEY_SERVICES.length - 1 ? "0.95rem" : "0",
                        borderBottom: idx !== FLYER_KEY_SERVICES.length - 1 ? "1px solid rgba(255, 255, 255, 0.06)" : "none",
                      }}
                    >
                      <div style={{
                        width: "26px",
                        height: "26px",
                        borderRadius: "50%",
                        background: "rgba(212, 175, 55, 0.15)",
                        color: "#F3C644",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        marginTop: "0.15rem",
                      }}>
                        <Icon name="checkCircle" size={15} />
                      </div>
                      <div>
                        <strong style={{ color: "#ffffff", fontSize: "0.95rem", display: "block", marginBottom: "0.2rem" }}>
                          {srv.name}
                        </strong>
                        <span style={{ color: "#94a3b8", fontSize: "0.825rem", lineHeight: 1.45 }}>
                          {srv.desc}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: "2rem", paddingTop: "1.25rem", borderTop: "1px solid rgba(255, 255, 255, 0.08)" }}>
                <Link
                  to="/services"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    color: "#F3C644",
                    fontWeight: 700,
                    fontSize: "0.875rem",
                    textDecoration: "none",
                  }}
                >
                  <span>Explore Full Service Delivery Portfolio</span>
                  <Icon name="arrowRight" size={14} />
                </Link>
              </div>
            </div>

            {/* Column 2: INDUSTRIES WE RECRUIT FOR (6 Sectors from Official Flyer) */}
            <div style={{
              background: "rgba(15, 31, 56, 0.75)",
              border: "1px solid rgba(56, 189, 248, 0.3)",
              borderRadius: "20px",
              padding: "2.25rem",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxShadow: "0 15px 35px rgba(0, 0, 0, 0.35)",
            }}>
              <div>
                <div style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.6rem",
                  background: "linear-gradient(135deg, #0c2d48 0%, #145da0 100%)",
                  color: "#ffffff",
                  padding: "0.4rem 1rem",
                  borderRadius: "30px",
                  fontWeight: 800,
                  fontSize: "0.875rem",
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  marginBottom: "1.5rem",
                  border: "1px solid rgba(56, 189, 248, 0.4)",
                }}>
                  <Icon name="grid" size={16} />
                  <span>Industries We Recruit For</span>
                </div>

                <div className="industries-subgrid">
                  {FLYER_INDUSTRIES.map((ind) => (
                    <div
                      key={ind.name}
                      style={{
                        background: "rgba(255, 255, 255, 0.04)",
                        border: "1px solid rgba(255, 255, 255, 0.08)",
                        borderRadius: "14px",
                        padding: "1.1rem",
                        transition: "all 0.2s ease",
                      }}
                    >
                      <div style={{
                        width: "38px",
                        height: "38px",
                        borderRadius: "10px",
                        background: `${ind.color}1a`,
                        color: ind.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginBottom: "0.75rem",
                      }}>
                        <Icon name={ind.icon} size={18} />
                      </div>
                      <h4 style={{ color: "#ffffff", fontSize: "0.9rem", fontWeight: 700, margin: "0 0 0.35rem 0" }}>
                        {ind.name}
                      </h4>
                      <div style={{ color: "#94a3b8", fontSize: "0.78rem", lineHeight: 1.45 }}>
                        {ind.roles}
                      </div>
                      <div style={{
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        color: ind.color,
                        marginTop: "0.6rem",
                      }}>
                        ● {ind.demand}
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{
                  background: "rgba(255, 255, 255, 0.04)",
                  borderRadius: "10px",
                  padding: "0.85rem 1rem",
                  textAlign: "center",
                  color: "#F3C644",
                  fontSize: "0.8125rem",
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  border: "1px dashed rgba(212, 175, 55, 0.35)",
                }}>
                  ✦ And Many More Industries Worldwide ✦
                </div>
              </div>

              <div style={{ marginTop: "2rem", paddingTop: "1.25rem", borderTop: "1px solid rgba(255, 255, 255, 0.08)" }}>
                <Link
                  to="/industries"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    color: "#38bdf8",
                    fontWeight: 700,
                    fontSize: "0.875rem",
                    textDecoration: "none",
                  }}
                >
                  <span>View All Global Industry Sectors</span>
                  <Icon name="arrowRight" size={14} />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          2. WHY CHOOSE US? SECTION (Everything you need in one platform)
          ========================================================================= */}
      <section style={{ padding: "5.5rem 0", background: "#ffffff" }}>
        <div className="container">
          
          {/* Section Heading */}
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <span style={{
              color: "#84cc16",
              fontWeight: 700,
              fontSize: "0.9375rem",
              display: "block",
              marginBottom: "0.4rem",
            }}>
              Why Choose Us?
            </span>
            <h2 style={{
              fontSize: "clamp(1.75rem, 3.5vw, 2.35rem)",
              fontWeight: 800,
              color: "#0f172a",
              letterSpacing: "-0.02em",
            }}>
              Everything you need in one platform.
            </h2>
          </div>

          {/* 2-Column Grid */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "3.5rem",
            alignItems: "center",
          }}>

            {/* Left: Organic Green Curved Shape with Team Image */}
            <div style={{ display: "flex", justifyContent: "center" }}>
              <div style={{
                width: "100%",
                maxWidth: "420px",
                height: "400px",
                borderRadius: "55% 45% 60% 40% / 50% 55% 45% 50%",
                border: "6px solid #84cc16",
                padding: "8px",
                background: "#f0fdf4",
                overflow: "hidden",
                boxShadow: "0 20px 40px rgba(132, 204, 22, 0.18)",
              }}>
                <img
                  src={teamCollaborate}
                  alt="Team Collaborating"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    borderRadius: "52% 42% 58% 38% / 48% 52% 42% 48%",
                  }}
                />
              </div>
            </div>

            {/* Right: 4 Distinct Feature Rows */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>

              {/* Feature 1: Smart Job Matching */}
              <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                <div style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "50%",
                  background: "#eff6ff",
                  border: "1px solid #bfdbfe",
                  color: "#2563eb",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  marginTop: "0.2rem",
                }}>
                  <Icon name="search" size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: "1.0625rem", fontWeight: 700, color: "#0f172a", marginBottom: "0.25rem" }}>
                    Smart Job Matching
                  </h4>
                  <p style={{ fontSize: "0.875rem", color: "#64748b", lineHeight: 1.5, margin: 0 }}>
                    Our AI-powered algorithm matches job seekers with the perfect opportunities based on skills, experience, and career goals.
                  </p>
                </div>
              </div>

              {/* Feature 2: Professional Training */}
              <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                <div style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "50%",
                  background: "#f8fafc",
                  border: "1px solid #e2e8f0",
                  color: "#0f172a",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  marginTop: "0.2rem",
                }}>
                  <Icon name="award" size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: "1.0625rem", fontWeight: 700, color: "#0f172a", marginBottom: "0.25rem" }}>
                    Professional Training
                  </h4>
                  <p style={{ fontSize: "0.875rem", color: "#64748b", lineHeight: 1.5, margin: 0 }}>
                    Access hundreds of industry-relevant courses to upskill, reskill, and stay competitive in today's job market.
                  </p>
                </div>
              </div>

              {/* Feature 3: Certification Programs */}
              <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                <div style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "50%",
                  background: "#fefce8",
                  border: "1px solid #fef08a",
                  color: "#ca8a04",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  marginTop: "0.2rem",
                }}>
                  <Icon name="checkCircle" size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: "1.0625rem", fontWeight: 700, color: "#0f172a", marginBottom: "0.25rem" }}>
                    Certification Programs
                  </h4>
                  <p style={{ fontSize: "0.875rem", color: "#64748b", lineHeight: 1.5, margin: 0 }}>
                    Earn recognized certifications upon course completion to boost your resume and stand out to employers.
                  </p>
                </div>
              </div>

              {/* Feature 4: Direct Communication */}
              <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                <div style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "50%",
                  background: "#ecfdf5",
                  border: "1px solid #a7f3d0",
                  color: "#059669",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  marginTop: "0.2rem",
                }}>
                  <Icon name="messageSquare" size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: "1.0625rem", fontWeight: 700, color: "#0f172a", marginBottom: "0.25rem" }}>
                    Direct Communication
                  </h4>
                  <p style={{ fontSize: "0.875rem", color: "#64748b", lineHeight: 1.5, margin: 0 }}>
                    Connect directly with recruiters and training instructors through our integrated messaging system.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>


      {/* =========================================================================
          3. RECOMMENDED JOBS SECTION (6 Cards Grid)
          ========================================================================= */}
      <section style={{ padding: "5rem 0", background: "#f8fafc", borderTop: "1px solid #e2e8f0", borderBottom: "1px solid #e2e8f0" }}>
        <div className="container">
          
          {/* Section Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2.5rem", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <span style={{ fontSize: "0.8125rem", fontWeight: 700, color: "#65a30d", textTransform: "uppercase", letterSpacing: "0.05em", display: "block", marginBottom: "0.25rem" }}>
                Visa-Sponsored Openings
              </span>
              <h2 style={{ fontSize: "1.875rem", fontWeight: 800, color: "#0f172a", margin: 0 }}>
                Featured Healthcare &amp; Global Vacancies
              </h2>
            </div>
            <Link
              to="/jobs"
              style={{
                border: "1px solid #cbd5e1",
                padding: "0.55rem 1.35rem",
                borderRadius: "9999px",
                color: "#1e293b",
                fontSize: "0.875rem",
                fontWeight: 700,
                background: "#ffffff",
                boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
                transition: "all 0.15s ease",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
              }}
            >
              <Icon name="search" size={14} color="#65a30d" />
              View All 10,000+ Jobs
            </Link>
          </div>

          {/* 6 Cards Grid (3 Columns) */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "1.5rem",
          }}>
            {RECOMMENDED_JOBS.map((job) => (
              <div
                key={job.id}
                style={{
                  background: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "16px",
                  padding: "1.5rem",
                  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.04)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transition: "transform 0.15s ease, box-shadow 0.15s ease",
                }}
              >
                <div>
                  {/* Company Row */}
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
                    <div style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "8px",
                      background: job.avatarColor,
                      color: "#ffffff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 800,
                      fontSize: "0.875rem",
                    }}>
                      {job.company.charAt(0)}
                    </div>
                    <div>
                      <span style={{ fontSize: "0.75rem", color: "#64748b", display: "block" }}>{job.company}</span>
                      <h4 style={{ fontSize: "1rem", fontWeight: 700, color: "#0f172a", margin: 0 }}>{job.role}</h4>
                    </div>
                  </div>

                  {/* Description */}
                  <p style={{ fontSize: "0.8125rem", color: "#64748b", lineHeight: 1.45, marginBottom: "1rem" }}>
                    {job.desc}
                  </p>

                  {/* Tags */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginBottom: "1rem" }}>
                    {job.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        style={{
                          background: "#f1f5f9",
                          color: "#475569",
                          fontSize: "0.6875rem",
                          fontWeight: 600,
                          padding: "0.2rem 0.55rem",
                          borderRadius: "4px",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Meta: Location, Salary, Type */}
                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: "0.75rem",
                    color: "#64748b",
                    paddingBottom: "1rem",
                  }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.25rem" }}>
                      <Icon name="mapPin" size={12} /> {job.location}
                    </span>
                    <span style={{ fontWeight: 600, color: "#0f172a" }}>
                      {job.salary}
                    </span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.25rem" }}>
                      <Icon name="clock" size={12} /> {job.type}
                    </span>
                  </div>
                </div>

                {/* Apply Button: Solid Green Pill */}
                <Link
                  to="/candidate/register"
                  onClick={() => setActiveRole("candidate")}
                  style={{
                    display: "block",
                    textAlign: "center",
                    background: "#84cc16",
                    color: "#ffffff",
                    fontSize: "0.84375rem",
                    fontWeight: 700,
                    padding: "0.6rem 1rem",
                    borderRadius: "9999px",
                    transition: "all 0.15s ease",
                  }}
                >
                  Apply Now
                </Link>

              </div>
            ))}
          </div>

        </div>
      </section>


      {/* =========================================================================
          4. TRENDING COURSES SECTION (Curated Courses from industry experts)
          ========================================================================= */}
      <section style={{ padding: "5rem 0", background: "#ffffff" }}>
        <div className="container">
          
          {/* Header */}
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "2.5rem", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <h2 style={{ fontSize: "1.875rem", fontWeight: 800, color: "#0f172a", marginBottom: "0.25rem" }}>
                Trending Courses
              </h2>
              <span style={{ fontSize: "0.875rem", color: "#64748b" }}>
                Curated Courses from industry experts
              </span>
            </div>
            <Link
              to="/services"
              style={{
                color: "#334155",
                fontSize: "0.875rem",
                fontWeight: 700,
                display: "inline-flex",
                alignItems: "center",
                gap: "0.35rem",
              }}
            >
              View all Courses →
            </Link>
          </div>

          {/* 4 Cards Grid */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "1.5rem",
          }}>
            {TRENDING_COURSES.map((course) => (
              <div
                key={course.id}
                style={{
                  background: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "16px",
                  overflow: "hidden",
                  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.04)",
                  transition: "transform 0.15s ease",
                }}
              >
                {/* Thumbnail with floating Category Badge */}
                <div style={{ position: "relative", height: "160px", overflow: "hidden" }}>
                  <img
                    src={course.image}
                    alt={course.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                  <span style={{
                    position: "absolute",
                    bottom: "10px",
                    left: "10px",
                    background: "rgba(15, 23, 42, 0.75)",
                    backdropFilter: "blur(6px)",
                    color: "#ffffff",
                    fontSize: "0.6875rem",
                    fontWeight: 700,
                    padding: "0.2rem 0.6rem",
                    borderRadius: "9999px",
                  }}>
                    {course.category}
                  </span>
                </div>

                {/* Body Content */}
                <div style={{ padding: "1.1rem" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "0.75rem", color: "#64748b", marginBottom: "0.5rem" }}>
                    <span>{course.modules}</span>
                    <span style={{ color: "#f59e0b", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: "0.2rem" }}>
                      <Icon name="star" size={12} color="#f59e0b" style={{ fill: "#f59e0b" }} /> {course.rating}
                    </span>
                  </div>

                  <h4 style={{ fontSize: "0.9375rem", fontWeight: 700, color: "#0f172a", lineHeight: 1.35, marginBottom: "0.5rem" }}>
                    {course.title}
                  </h4>

                  <span style={{ fontSize: "0.75rem", color: "#94a3b8" }}>
                    {course.instructor}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* =========================================================================
          5. "LOOKING TO HIRE TALENT? / GET IN TOUCH!" CTA BANNER
          ========================================================================= */}
      <section style={{ padding: "4rem 0 5rem 0", background: "#ffffff" }}>
        <div className="container">
          
          <div style={{
            background: "linear-gradient(135deg, #14532d 0%, #166534 50%, #15803d 100%)",
            borderRadius: "28px",
            padding: "3.5rem 3rem",
            color: "#ffffff",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "2.5rem",
            alignItems: "center",
            boxShadow: "0 20px 50px rgba(20, 83, 45, 0.25)",
          }}>

            {/* Left side: Looking to hire talent? */}
            <div>
              <h2 style={{ fontSize: "clamp(1.85rem, 3vw, 2.5rem)", fontWeight: 800, marginBottom: "1rem", color: "#ffffff" }}>
                Looking to hire talent?
              </h2>
              <p style={{ fontSize: "1.0625rem", color: "#bbf7d0", lineHeight: 1.6, marginBottom: "2rem", maxWidth: "460px" }}>
                Access our network of 50,000+ verified professionals and learners. Recruit from our top candidates and international graduates directly.
              </p>

              <Link
                to="/for-employers"
                style={{
                  background: "#84cc16",
                  color: "#ffffff",
                  fontWeight: 700,
                  fontSize: "0.9375rem",
                  padding: "0.85rem 2rem",
                  borderRadius: "9999px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  boxShadow: "0 4px 14px rgba(132, 204, 22, 0.4)",
                  transition: "all 0.15s ease",
                }}
              >
                Hire Global Talent
              </Link>
            </div>

            {/* Right side: Get In Touch! Container */}
            <div>
              <div style={{
                background: "rgba(255, 255, 255, 0.1)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                borderRadius: "20px",
                padding: "2rem",
                boxShadow: "inset 0 1px 1px rgba(255, 255, 255, 0.2)",
              }}>
                <h3 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: "0.5rem", color: "#ffffff", textAlign: "center" }}>
                  Get In Touch!
                </h3>
                <p style={{ fontSize: "0.875rem", color: "#dcfce7", textAlign: "center", lineHeight: 1.5, marginBottom: "1.5rem" }}>
                  Subscribe to get in touch and to enjoy discounts, job offers and much more!
                </p>

                {emailSubscribed ? (
                  <div style={{
                    background: "#84cc16",
                    color: "#ffffff",
                    padding: "0.75rem",
                    borderRadius: "9999px",
                    textAlign: "center",
                    fontWeight: 700,
                    fontSize: "0.875rem",
                  }}>
                    <Icon name="checkCircle" size={16} style={{ verticalAlign: "middle", marginRight: "0.35rem" }} /> Thank you for subscribing!
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    <input
                      type="email"
                      required
                      placeholder="Enter your email address..."
                      value={subscriberEmail}
                      onChange={(e) => setSubscriberEmail(e.target.value)}
                      style={{
                        padding: "0.75rem 1.25rem",
                        borderRadius: "9999px",
                        border: "1px solid rgba(255, 255, 255, 0.3)",
                        background: "#ffffff",
                        color: "#0f172a",
                        fontSize: "0.875rem",
                        outline: "none",
                      }}
                    />
                    <button
                      type="submit"
                      style={{
                        background: "#84cc16",
                        color: "#ffffff",
                        fontWeight: 700,
                        fontSize: "0.875rem",
                        padding: "0.75rem 1.5rem",
                        borderRadius: "9999px",
                        border: "none",
                        cursor: "pointer",
                        boxShadow: "0 4px 12px rgba(132, 204, 22, 0.35)",
                        transition: "all 0.15s ease",
                      }}
                    >
                      Subscribe
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
