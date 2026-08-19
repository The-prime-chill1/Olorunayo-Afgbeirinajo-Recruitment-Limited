import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { usePlatform } from "../../context/PlatformContext";
import { DEMO_PRESETS } from "../../data";
import { Icon } from "../../components/Icons";
import { resetPasswordWithFirebase, loginWithFirebase } from "../../firebase/authService";
import logoImg from "../../assets/logo.jpeg";

export default function CandidateLogin() {
  const { setActiveRole, setCurrentCandidate, allCandidates, loadDemoPreset } = usePlatform();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Forgot password state
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetStatus, setResetStatus] = useState(""); // "sending" | "sent" | "error"
  const [resetMessage, setResetMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");
    setIsLoggingIn(true);

    try {
      // Attempt Firebase authentication with the entered credentials
      const result = await loginWithFirebase(email, password);

      if (!result.success) {
        // Show user-friendly Firebase error messages
        const msg = result.error || "Login failed.";
        if (msg.includes("EMAIL_NOT_FOUND") || msg.includes("INVALID_LOGIN_CREDENTIALS") || msg.includes("INVALID_PASSWORD")) {
          setLoginError("Incorrect email or password. Please try again.");
        } else if (msg.includes("USER_DISABLED")) {
          setLoginError("This account has been disabled. Please contact support.");
        } else if (msg.includes("TOO_MANY_ATTEMPTS")) {
          setLoginError("Too many failed attempts. Please try again later.");
        } else {
          setLoginError(msg);
        }
        setIsLoggingIn(false);
        return;
      }

      // Firebase login succeeded — find the matching candidate by email
      const loggedInEmail = result.user?.email?.toLowerCase();
      const matchedCandidate = allCandidates.find(
        (c) => c.account?.email?.toLowerCase() === loggedInEmail
      );

      if (matchedCandidate) {
        // Load the correct candidate's data
        setCurrentCandidate(matchedCandidate);
      } else {
        // Authenticated but no local profile found — create a minimal session
        setCurrentCandidate((prev) => ({
          ...prev,
          account: {
            ...prev.account,
            email: result.user.email,
            fullName: result.user.displayName || prev.account?.fullName || "",
          },
        }));
      }

      setActiveRole("candidate");
      navigate("/candidate/dashboard");
    } catch (err) {
      setLoginError("An unexpected error occurred. Please try again.");
      setIsLoggingIn(false);
    }
  };

  const handleQuickPreset = (presetId) => {
    loadDemoPreset(presetId);
    navigate("/candidate/dashboard");
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    if (!resetEmail || !resetEmail.includes("@")) {
      setResetStatus("error");
      setResetMessage("Please enter a valid email address.");
      return;
    }

    setResetStatus("sending");
    setResetMessage("");

    try {
      const result = await resetPasswordWithFirebase(resetEmail);
      if (result.success) {
        setResetStatus("sent");
        setResetMessage("A password reset link has been sent to your email. Please check your inbox and spam folder.");
      } else {
        setResetStatus("error");
        // Make Firebase error messages more user-friendly
        const errorMsg = result.error || "Failed to send reset email.";
        if (errorMsg.includes("EMAIL_NOT_FOUND")) {
          setResetMessage("No account found with this email address. Please check and try again, or register a new account.");
        } else if (errorMsg.includes("INVALID_EMAIL")) {
          setResetMessage("The email address format is invalid. Please enter a valid email.");
        } else if (errorMsg.includes("TOO_MANY_ATTEMPTS")) {
          setResetMessage("Too many reset attempts. Please try again later.");
        } else {
          setResetMessage(errorMsg);
        }
      }
    } catch (err) {
      setResetStatus("error");
      setResetMessage("An unexpected error occurred. Please try again.");
    }
  };

  const openForgotModal = (e) => {
    e.preventDefault();
    setResetEmail(email || "");
    setResetStatus("");
    setResetMessage("");
    setShowForgotModal(true);
  };

  const closeForgotModal = () => {
    setShowForgotModal(false);
    setResetStatus("");
    setResetMessage("");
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
                <a href="#forgot" onClick={openForgotModal} style={{ fontSize: "0.75rem", color: "var(--gold-700)", fontWeight: 600 }}>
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

            {loginError && (
              <div style={{
                background: "rgba(239, 68, 68, 0.08)",
                border: "1px solid rgba(239, 68, 68, 0.2)",
                borderRadius: "8px",
                padding: "0.75rem 1rem",
                fontSize: "0.8125rem",
                color: "#dc2626",
                display: "flex",
                alignItems: "flex-start",
                gap: "0.5rem",
              }}>
                <Icon name="alertTriangle" size={16} color="#dc2626" style={{ flexShrink: 0, marginTop: "1px" }} />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              className="btn btn-gold w-full"
              disabled={isLoggingIn}
              style={{ marginTop: "0.5rem", opacity: isLoggingIn ? 0.7 : 1 }}
            >
              {isLoggingIn ? (
                <><Icon name="refresh" size={16} /> Signing In...</>
              ) : (
                "Sign In to Candidate Dashboard"
              )}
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

      {/* ─── Forgot Password Modal ─── */}
      {showForgotModal && (
        <div
          onClick={closeForgotModal}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "rgba(10, 15, 30, 0.6)",
            backdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1rem",
            animation: "fadeIn 0.2s ease",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#ffffff",
              borderRadius: "16px",
              boxShadow: "0 25px 60px rgba(0,0,0,0.25)",
              width: "100%",
              maxWidth: "460px",
              overflow: "hidden",
              animation: "slideUp 0.3s ease",
            }}
          >
            {/* Modal Header */}
            <div style={{
              background: "linear-gradient(135deg, var(--navy-950), var(--navy-800))",
              padding: "1.75rem 2rem",
              color: "#ffffff",
              position: "relative",
            }}>
              <button
                onClick={closeForgotModal}
                style={{
                  position: "absolute",
                  top: "1rem",
                  right: "1rem",
                  background: "rgba(255,255,255,0.15)",
                  border: "none",
                  color: "#ffffff",
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) => e.target.style.background = "rgba(255,255,255,0.3)"}
                onMouseLeave={(e) => e.target.style.background = "rgba(255,255,255,0.15)"}
              >
                ✕
              </button>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
                <div style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  background: "rgba(207, 168, 78, 0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                  <Icon name="lock" size={22} color="var(--gold-400)" />
                </div>
                <div>
                  <h2 style={{ fontSize: "1.25rem", fontWeight: 800, margin: 0 }}>Reset Your Password</h2>
                  <p style={{ fontSize: "0.8125rem", opacity: 0.75, margin: 0 }}>Firebase Authentication</p>
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <div style={{ padding: "2rem" }}>
              {resetStatus === "sent" ? (
                /* ── Success State ── */
                <div style={{ textAlign: "center", padding: "1rem 0" }}>
                  <div style={{
                    width: "64px",
                    height: "64px",
                    borderRadius: "50%",
                    background: "rgba(16, 185, 129, 0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 1.25rem auto",
                  }}>
                    <Icon name="checkCircle" size={32} color="var(--emerald-600)" />
                  </div>
                  <h3 style={{ fontSize: "1.125rem", fontWeight: 700, color: "var(--navy-950)", marginBottom: "0.75rem" }}>
                    Reset Link Sent Successfully!
                  </h3>
                  <p style={{ fontSize: "0.875rem", color: "var(--slate-600)", lineHeight: 1.6, marginBottom: "1.5rem" }}>
                    {resetMessage}
                  </p>
                  <div style={{
                    background: "rgba(207, 168, 78, 0.08)",
                    border: "1px solid rgba(207, 168, 78, 0.2)",
                    borderRadius: "8px",
                    padding: "0.875rem",
                    fontSize: "0.8125rem",
                    color: "var(--slate-700)",
                    marginBottom: "1.5rem",
                    textAlign: "left",
                  }}>
                    <strong style={{ display: "block", marginBottom: "0.25rem", color: "var(--navy-950)" }}>
                      <Icon name="mail" size={14} /> Check your email:
                    </strong>
                    <span style={{ color: "var(--gold-700)", fontWeight: 600 }}>{resetEmail}</span>
                  </div>
                  <button
                    onClick={closeForgotModal}
                    className="btn btn-navy"
                    style={{ width: "100%" }}
                  >
                    Return to Sign In
                  </button>
                </div>
              ) : (
                /* ── Form State ── */
                <form onSubmit={handleForgotPassword}>
                  <p style={{ fontSize: "0.875rem", color: "var(--slate-600)", marginBottom: "1.25rem", lineHeight: 1.6 }}>
                    Enter the email address you used to register. We'll send you a secure link from Firebase to create a new password.
                  </p>

                  {resetStatus === "error" && resetMessage && (
                    <div style={{
                      background: "rgba(239, 68, 68, 0.08)",
                      border: "1px solid rgba(239, 68, 68, 0.2)",
                      borderRadius: "8px",
                      padding: "0.75rem 1rem",
                      fontSize: "0.8125rem",
                      color: "#dc2626",
                      marginBottom: "1rem",
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "0.5rem",
                    }}>
                      <Icon name="alertTriangle" size={16} color="#dc2626" style={{ flexShrink: 0, marginTop: "1px" }} />
                      <span>{resetMessage}</span>
                    </div>
                  )}

                  <div className="form-group" style={{ margin: "0 0 1.25rem 0" }}>
                    <label className="form-label">Registered Email Address</label>
                    <input
                      type="email"
                      required
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      placeholder="Enter your registered email"
                      className="form-control"
                      autoFocus
                      style={{ fontSize: "0.9375rem" }}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-gold"
                    disabled={resetStatus === "sending"}
                    style={{
                      width: "100%",
                      marginBottom: "0.75rem",
                      minHeight: "44px",
                      opacity: resetStatus === "sending" ? 0.7 : 1,
                    }}
                  >
                    {resetStatus === "sending" ? (
                      <>
                        <Icon name="refresh" size={16} /> Sending Reset Link...
                      </>
                    ) : (
                      <>
                        <Icon name="mail" size={16} /> Send Password Reset Link
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={closeForgotModal}
                    className="btn btn-outline-dark"
                    style={{ width: "100%" }}
                  >
                    Cancel
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}
