import React, { useState } from "react";
import { Link } from "react-router-dom";
import { COMPANY_INFO, COUNTRIES, WHY_CHOOSE_US } from "../data";
import { Icon } from "../components/Icons";
import { usePlatform } from "../context/PlatformContext";

// Generated high-resolution image assets matching reference UI/UX mockup
import heroStudent from "C:/Users/Hp/.gemini/antigravity-ide/brain/bd50a6a4-b290-4e15-84d2-dc74b00a4ae2/hero_student_1786979190948.jpg";
import teamCollaborate from "C:/Users/Hp/.gemini/antigravity-ide/brain/bd50a6a4-b290-4e15-84d2-dc74b00a4ae2/team_collaborate_1786979109306.jpg";
import pathwayUiUx from "C:/Users/Hp/.gemini/antigravity-ide/brain/bd50a6a4-b290-4e15-84d2-dc74b00a4ae2/pathway_uiux_1786979355795.jpg";
import pathwayReact from "C:/Users/Hp/.gemini/antigravity-ide/brain/bd50a6a4-b290-4e15-84d2-dc74b00a4ae2/pathway_react_1786979382447.jpg";
import pathwayMarketing from "C:/Users/Hp/.gemini/antigravity-ide/brain/bd50a6a4-b290-4e15-84d2-dc74b00a4ae2/pathway_marketing_1786979417365.jpg";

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

  // 6 Recommended Jobs matching mockup cards
  const RECOMMENDED_JOBS = [
    {
      id: "rec-1",
      company: "DesignStudio Co.",
      avatarColor: "#f59e0b",
      role: "Senior Full Stack Developer",
      desc: "We are looking for a frontend expert to lead our React team...",
      tags: ["React", "Node.js", "AWS", "TypeScript"],
      location: "Remote",
      salary: "$120K - $150K",
      type: "Full Time",
    },
    {
      id: "rec-2",
      company: "Data Analytics Pro",
      avatarColor: "#3b82f6",
      role: "Data Analyst",
      desc: "Driving growth through innovative digital marketing strategies...",
      tags: ["Python", "SQL", "Excel", "Tableau"],
      location: "El paso, TX",
      salary: "$100K - $115K",
      type: "Full Time",
    },
    {
      id: "rec-3",
      company: "TechFlow System",
      avatarColor: "#10b981",
      role: "Senior Engineer Developer",
      desc: "We are looking for a frontend expert to lead our React team...",
      tags: ["React", "Node.js", "AWS", "TypeScript"],
      location: "New York, NY",
      salary: "$140K - $180K",
      type: "Full Time",
    },
    {
      id: "rec-4",
      company: "CyberSecure System",
      avatarColor: "#ef4444",
      role: "CyberSecurity Specialist",
      desc: "Join our security team to build secure interfaces for global clients...",
      tags: ["CISSP", "PT", "NS", "Cloud"],
      location: "Austin, TX",
      salary: "$100K - $140K",
      type: "Full Time",
    },
    {
      id: "rec-5",
      company: "ProductMind Inc.",
      avatarColor: "#8b5cf6",
      role: "Product Manager",
      desc: "Join our Product team to promote products for global clients...",
      tags: ["Agile", "RoadMap", "Stakeholder AI", "SaaS"],
      location: "Seattle, WA",
      salary: "$110K - $150K",
      type: "Full Time",
    },
    {
      id: "rec-6",
      company: "MarketMasters LLC",
      avatarColor: "#ec4899",
      role: "Digital Marketing Manager",
      desc: "Driving growth through innovative digital marketing strategies...",
      tags: ["SEO", "Social M", "Content", "Analytics"],
      location: "New York, NY",
      salary: "$140K - $180K",
      type: "Full Time",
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
          1. HERO SECTION (Empower Your Career, Master New Skills)
          ========================================================================= */}
      <section style={{
        position: "relative",
        background: "linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)",
        padding: "4rem 0 5rem 0",
        overflow: "hidden",
      }}>
        <div className="container">
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "3.5rem",
            alignItems: "center",
          }}>

            {/* Left Content */}
            <div>
              <h1 style={{
                fontSize: "clamp(2.4rem, 4.5vw, 3.75rem)",
                fontWeight: 800,
                color: "#0f172a",
                lineHeight: 1.15,
                letterSpacing: "-0.025em",
                marginBottom: "1.25rem",
              }}>
                Empower Your Career,<br />
                <span style={{ color: "#84cc16" }}>Master New Skills.</span>
              </h1>

              <p style={{
                fontSize: "1.0625rem",
                color: "#64748b",
                lineHeight: 1.65,
                marginBottom: "2.25rem",
                maxWidth: "520px",
              }}>
                Connect with top employers and level up with premium courses and international recruitment pathways. The all-in-one platform for professional growth.
              </p>

              {/* Action Buttons: Green Pill + Dark Pill */}
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "1rem" }}>
                <Link
                  to="/jobs"
                  style={{
                    background: "#84cc16",
                    color: "#ffffff",
                    fontWeight: 700,
                    fontSize: "0.9375rem",
                    padding: "0.85rem 2rem",
                    borderRadius: "9999px",
                    boxShadow: "0 4px 14px rgba(132, 204, 22, 0.4)",
                    transition: "all 0.15s ease",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  Find your dream Job
                </Link>

                <Link
                  to="/services"
                  style={{
                    background: "#0f172a",
                    color: "#ffffff",
                    fontWeight: 700,
                    fontSize: "0.9375rem",
                    padding: "0.85rem 2rem",
                    borderRadius: "9999px",
                    transition: "all 0.15s ease",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  Browse Courses
                </Link>
              </div>
            </div>

            {/* Right Visual: Student with Backpack & Floating Badges */}
            <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
              
              {/* Green Circular Outline Accent */}
              <div style={{
                position: "absolute",
                top: "-15px",
                right: "12%",
                width: "120px",
                height: "120px",
                borderRadius: "50%",
                border: "4px solid #84cc16",
                zIndex: 1,
                pointerEvents: "none",
              }} />

              {/* Main Photo Container */}
              <div style={{
                position: "relative",
                borderRadius: "32px",
                overflow: "hidden",
                boxShadow: "0 20px 50px rgba(0, 0, 0, 0.12)",
                maxWidth: "480px",
                width: "100%",
                zIndex: 2,
              }}>
                <img
                  src={heroStudent}
                  alt="Student Empowering Career"
                  style={{
                    width: "100%",
                    height: "440px",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>

              {/* Floating Badge Top-Right: 500+ Courses */}
              <div style={{
                position: "absolute",
                top: "15%",
                right: "0%",
                background: "#ffffff",
                padding: "0.5rem 1rem",
                borderRadius: "9999px",
                boxShadow: "0 10px 30px rgba(0, 0, 0, 0.12)",
                border: "1px solid #e2e8f0",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                zIndex: 3,
              }}>
                <div style={{
                  width: "28px",
                  height: "28px",
                  borderRadius: "50%",
                  background: "#dcfce7",
                  color: "#16a34a",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                  <Icon name="award" size={16} />
                </div>
                <div>
                  <strong style={{ fontSize: "0.875rem", color: "#0f172a", display: "block", lineHeight: 1.1 }}>500+</strong>
                  <span style={{ fontSize: "0.6875rem", color: "#64748b" }}>Courses</span>
                </div>
              </div>

              {/* Floating Badge Bottom-Left: 10000+ Active Job */}
              <div style={{
                position: "absolute",
                bottom: "10%",
                left: "-2%",
                background: "#ffffff",
                padding: "0.5rem 1rem",
                borderRadius: "9999px",
                boxShadow: "0 10px 30px rgba(0, 0, 0, 0.12)",
                border: "1px solid #e2e8f0",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                zIndex: 3,
              }}>
                <div style={{
                  width: "28px",
                  height: "28px",
                  borderRadius: "50%",
                  background: "#fef3c7",
                  color: "#d97706",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                  <Icon name="briefcase" size={16} />
                </div>
                <div>
                  <strong style={{ fontSize: "0.875rem", color: "#0f172a", display: "block", lineHeight: 1.1 }}>10000+</strong>
                  <span style={{ fontSize: "0.6875rem", color: "#64748b" }}>Active Job</span>
                </div>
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
              <h2 style={{ fontSize: "1.875rem", fontWeight: 800, color: "#0f172a", margin: 0 }}>
                Recommended Jobs
              </h2>
            </div>
            <Link
              to="/jobs"
              style={{
                border: "1px solid #cbd5e1",
                padding: "0.45rem 1.25rem",
                borderRadius: "9999px",
                color: "#334155",
                fontSize: "0.875rem",
                fontWeight: 600,
                background: "#ffffff",
                transition: "all 0.15s ease",
              }}
            >
              View Jobs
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
