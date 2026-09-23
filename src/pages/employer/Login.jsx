import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { usePlatform } from "../../context/PlatformContext";
import { Icon } from "../../components/Icons";
import logoImg from "../../assets/logo.jpeg";

export default function EmployerLogin() {
  const { setActiveRole, setEmployerUser } = usePlatform();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please enter your corporate email and password.");
      return;
    }
    setEmployerUser({
      companyName: email.split("@")[0].replace(/[._-]/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()) + " (Corporate)",
      email: email.trim().toLowerCase(),
      verified: true,
      postedJobs: [],
    });
    setActiveRole("employer");
    navigate("/employer/dashboard");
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
            Employer Portal Sign In
          </h1>
          <p style={{ fontSize: "0.9375rem", color: "var(--slate-600)" }}>
            Review applicants, schedule video interviews, and issue official offers.
          </p>
        </div>

        <div className="card" style={{ padding: "2.5rem", marginBottom: "1.5rem" }}>
          <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div className="form-group" style={{ margin: 0 }}>
              <label className="form-label">Corporate Email Address</label>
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
                <a href="#forgot" onClick={(e) => { e.preventDefault(); alert("Password reset link dispatched."); }} style={{ fontSize: "0.75rem", color: "var(--gold-700)", fontWeight: 600 }}>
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

            <button type="submit" className="btn btn-navy w-full" style={{ marginTop: "0.5rem" }}>
              Sign In to Employer ATS Portal
            </button>
          </form>

          <div style={{ textAlign: "center", marginTop: "1.5rem", paddingTop: "1.25rem", borderTop: "1px solid var(--slate-100)", fontSize: "0.875rem" }}>
            <span style={{ color: "var(--slate-600)" }}>Need an Employer account? </span>
            <Link to="/employer/register" style={{ color: "var(--gold-700)", fontWeight: 700 }}>
              Register Company
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
