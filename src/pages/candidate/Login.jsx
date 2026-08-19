import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { usePlatform } from "../../context/PlatformContext";
import { DEMO_PRESETS } from "../../data";
import { Icon } from "../../components/Icons";
import logoImg from "../../assets/logo.jpeg";

export default function CandidateLogin() {
  const { setActiveRole, loadDemoPreset } = usePlatform();
  const navigate = useNavigate();

  const [email, setEmail] = useState("amina.adeyemi@example.com");
  const [password, setPassword] = useState("password123");

  const handleLogin = (e) => {
    e.preventDefault();
    setActiveRole("candidate");
    navigate("/candidate/dashboard");
  };

  const handleQuickPreset = (presetId) => {
    loadDemoPreset(presetId);
    navigate("/candidate/dashboard");
  };

  return (
    <div style={{ backgroundColor: "var(--slate-100)", minHeight: "calc(100vh - 120px)", padding: "4.5rem 0" }}>
      <div className="container" style={{ maxWidth: "520px" }}>
        
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <img
            src={logoImg}
            alt="Olorunayo Afigbeirinajo Recruitment Limited"
            style={{
              height: "72px",
              width: "auto",
              objectFit: "contain",
              margin: "0 auto 1rem auto",
              display: "block",
            }}
          />
          <h1 style={{ fontSize: "2rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "0.5rem" }}>
            Candidate Portal Sign In
          </h1>
          <p style={{ fontSize: "0.9375rem", color: "var(--slate-600)" }}>
            Access your 12-stage recruitment timeline, CV enhancement, and interviews.
          </p>
        </div>

        <div className="card" style={{ padding: "2.5rem", marginBottom: "1.5rem" }}>
          <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-control"
              />
            </div>

            <div className="form-group" style={{ margin: 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.375rem" }}>
                <label className="form-label" style={{ margin: 0 }}>Password</label>
                <a href="#forgot" onClick={(e) => { e.preventDefault(); alert("Password reset link sent to your registered email."); }} style={{ fontSize: "0.75rem", color: "var(--gold-700)", fontWeight: 600 }}>
                  Forgot password?
                </a>
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-control"
              />
            </div>

            <button type="submit" className="btn btn-gold w-full" style={{ marginTop: "0.5rem" }}>
              Sign In to Candidate Dashboard
            </button>
          </form>

          <div style={{ textAlign: "center", marginTop: "1.5rem", paddingTop: "1.25rem", borderTop: "1px solid var(--slate-100)", fontSize: "0.875rem" }}>
            <span style={{ color: "var(--slate-600)" }}>Don't have an account yet? </span>
            <Link to="/candidate/register" style={{ color: "var(--gold-700)", fontWeight: 700 }}>
              Register Profile for Free
            </Link>
          </div>
        </div>

        {/* 1-Click Candidate Pipeline Simulator */}
        <div style={{
          background: "#ffffff",
          border: "1px solid var(--slate-200)",
          borderRadius: "12px",
          padding: "1.25rem",
        }}>
          <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--navy-950)", textTransform: "uppercase", display: "block", marginBottom: "0.75rem" }}>
            Demo Profile Launcher:
          </span>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {DEMO_PRESETS.map((p) => (
              <button
                key={p.id}
                onClick={() => handleQuickPreset(p.id)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "0.5rem 0.75rem",
                  background: "var(--slate-50)",
                  border: "1px solid var(--slate-200)",
                  borderRadius: "6px",
                  fontSize: "0.8125rem",
                  cursor: "pointer",
                  color: "var(--navy-950)",
                  fontWeight: 600,
                  transition: "background 0.15s",
                }}
              >
                <span>{p.label}</span>
                <Icon name="arrowRight" size={14} color="var(--gold-600)" />
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
