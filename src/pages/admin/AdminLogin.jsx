import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { usePlatform } from "../../context/PlatformContext";
import { createAdminSession } from "../../components/ProtectedRoute";
import logoImg from "../../assets/logo.jpeg";

// ─── Security Configurations & Brute Force Limits ─────────────────────────────
const MAX_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 10 * 60 * 1000; // 10 minutes lockout

const ADMIN_EMAIL = (import.meta.env.VITE_ADMIN_EMAIL || "olorunayoafigbeirinajorecruitm@gmail.com").trim().toLowerCase();
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || "@#Ajax_479";

// ─── Animated Canvas Background ───────────────────────────────────────────────
function AnimatedBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    let w, h;
    const particles = [];
    const COUNT = 70;

    function resize() {
      w = canvas.width  = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }

    function initParticles() {
      particles.length = 0;
      for (let i = 0; i < COUNT; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 2.5 + 0.5,
          dx: (Math.random() - 0.5) * 0.4,
          dy: (Math.random() - 0.5) * 0.4,
          alpha: Math.random() * 0.6 + 0.2,
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);

      // Deep navy gradient bg
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0,   "#050c1a");
      grad.addColorStop(0.5, "#0a1628");
      grad.addColorStop(1,   "#0d1f3c");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Gold orb
      const orb1 = ctx.createRadialGradient(w*0.2, h*0.3, 0, w*0.2, h*0.3, w*0.35);
      orb1.addColorStop(0, "rgba(207,168,78,0.12)");
      orb1.addColorStop(1, "transparent");
      ctx.fillStyle = orb1;
      ctx.fillRect(0, 0, w, h);

      // Blue orb
      const orb2 = ctx.createRadialGradient(w*0.8, h*0.7, 0, w*0.8, h*0.7, w*0.3);
      orb2.addColorStop(0, "rgba(30,80,160,0.18)");
      orb2.addColorStop(1, "transparent");
      ctx.fillStyle = orb2;
      ctx.fillRect(0, 0, w, h);

      // Particles
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(207,168,78,${p.alpha})`;
        ctx.fill();
        p.x += p.dx; p.y += p.dy;
        if (p.x < 0 || p.x > w) p.dx *= -1;
        if (p.y < 0 || p.y > h) p.dy *= -1;
      });

      // Connecting lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx*dx + dy*dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(207,168,78,${0.08*(1-dist/120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    }

    resize(); initParticles(); draw();
    window.addEventListener("resize", () => { resize(); initParticles(); });
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed", inset: 0, width: "100%", height: "100%",
        zIndex: 0, pointerEvents: "none",
      }}
    />
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────
export default function AdminLogin() {
  const { setActiveRole } = usePlatform();
  const navigate = useNavigate();
  const location = useLocation();

  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error,    setError]    = useState("");
  const [loading,  setLoading]  = useState(false);
  const [shake,    setShake]    = useState(false);
  const [success,  setSuccess]  = useState(false);

  // Notice from ProtectedRoute redirection
  const redirectNotice = location.state?.message || "";

  // Brute-force lockout state
  const [lockoutRemaining, setLockoutRemaining] = useState(() => {
    try {
      const lockedUntil = sessionStorage.getItem("oarl_admin_lockout_until");
      if (lockedUntil) {
        const diff = parseInt(lockedUntil, 10) - Date.now();
        return diff > 0 ? Math.ceil(diff / 1000) : 0;
      }
    } catch {
      // Ignore
    }
    return 0;
  });

  // Countdown timer for lockout
  useEffect(() => {
    if (lockoutRemaining <= 0) return;
    const timer = setInterval(() => {
      setLockoutRemaining((prev) => {
        if (prev <= 1) {
          sessionStorage.removeItem("oarl_admin_lockout_until");
          sessionStorage.removeItem("oarl_admin_failed_attempts");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [lockoutRemaining]);

  const triggerShake = () => { setShake(true); setTimeout(() => setShake(false), 600); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (lockoutRemaining > 0) {
      setError(`Access locked for security. Please wait ${Math.floor(lockoutRemaining / 60)}m ${lockoutRemaining % 60}s before retrying.`);
      triggerShake();
      return;
    }

    if (!email || !password) {
      setError("Please enter both email and password.");
      triggerShake();
      return;
    }

    setLoading(true);
    await new Promise(r => setTimeout(r, 800));

    const emailMatch = email.trim().toLowerCase() === ADMIN_EMAIL;
    const passMatch = password === ADMIN_PASSWORD;

    if (emailMatch && passMatch) {
      // Clear failed attempts upon success
      sessionStorage.removeItem("oarl_admin_failed_attempts");
      sessionStorage.removeItem("oarl_admin_lockout_until");

      // Generate cryptographically guarded session token (valid 2 hrs)
      createAdminSession();

      setSuccess(true);
      setActiveRole("admin");
      setTimeout(() => navigate("/admin/dashboard"), 600);
    } else {
      setLoading(false);

      // Increment failed attempts
      const currentFails = parseInt(sessionStorage.getItem("oarl_admin_failed_attempts") || "0", 10) + 1;
      sessionStorage.setItem("oarl_admin_failed_attempts", String(currentFails));

      if (currentFails >= MAX_ATTEMPTS) {
        const until = Date.now() + LOCKOUT_DURATION_MS;
        sessionStorage.setItem("oarl_admin_lockout_until", String(until));
        setLockoutRemaining(Math.ceil(LOCKOUT_DURATION_MS / 1000));
        setError("Security Lockout: Maximum failed attempts exceeded. Form locked for 10 minutes.");
      } else {
        const remaining = MAX_ATTEMPTS - currentFails;
        setError(`Invalid administrator credentials. Access denied. (${remaining} ${remaining === 1 ? "attempt" : "attempts"} remaining)`);
      }
      triggerShake();
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');

        .al-root {
          position: fixed; inset: 0;
          display: flex; align-items: center; justify-content: center;
          padding: 1.5rem 1rem; font-family: 'Inter', sans-serif; z-index: 10;
          overflow-y: auto;
          -webkit-overflow-scrolling: touch;
        }

        .al-card {
          position: relative; width: 100%; max-width: 480px;
          background: rgba(10,20,45,0.65);
          border: 1px solid rgba(207,168,78,0.22);
          border-radius: 24px;
          backdrop-filter: blur(28px) saturate(1.6);
          -webkit-backdrop-filter: blur(28px) saturate(1.6);
          box-shadow: 0 0 0 1px rgba(207,168,78,0.08) inset,
                      0 32px 80px rgba(0,0,0,0.55),
                      0 0 60px rgba(207,168,78,0.05);
          overflow: hidden;
          animation: cardIn 0.55s cubic-bezier(0.22,1,0.36,1) both;
        }
        @keyframes cardIn {
          from { opacity:0; transform:translateY(32px) scale(0.96); }
          to   { opacity:1; transform:translateY(0) scale(1); }
        }
        .al-card.shake { animation: shakeX 0.55s cubic-bezier(0.36,0.07,0.19,0.97) both; }
        @keyframes shakeX {
          10%,90% { transform:translateX(-4px); }
          20%,80% { transform:translateX(6px);  }
          30%,50%,70% { transform:translateX(-6px); }
          40%,60% { transform:translateX(6px);  }
        }

        .al-topbar {
          height: 3px;
          background: linear-gradient(90deg, transparent, #CFA84E, #e8c96a, #CFA84E, transparent);
          position: absolute; top:0; left:0; right:0;
        }

        .al-header { padding: 2.5rem 2.5rem 0; text-align: center; }

        .al-logo-ring {
          width: 80px; height: 80px; border-radius: 50%;
          border: 2px solid rgba(207,168,78,0.4); padding: 4px;
          margin: 0 auto 1.25rem;
          box-shadow: 0 0 24px rgba(207,168,78,0.2);
          animation: logoPulse 3s ease-in-out infinite;
        }
        @keyframes logoPulse {
          0%,100% { box-shadow: 0 0 24px rgba(207,168,78,0.2); }
          50%     { box-shadow: 0 0 40px rgba(207,168,78,0.45); }
        }
        .al-logo-ring img { width:100%; height:100%; border-radius:50%; object-fit:cover; }

        .al-badge {
          display: inline-flex; align-items: center; gap: 0.375rem;
          background: rgba(207,168,78,0.12); border:1px solid rgba(207,168,78,0.25);
          color: #e8c96a; font-size: 0.6875rem; font-weight: 700;
          letter-spacing: 0.12em; text-transform: uppercase;
          padding: 0.25rem 0.875rem; border-radius: 100px; margin-bottom: 0.875rem;
        }
        .al-badge::before {
          content:""; width:6px; height:6px; border-radius:50%; background:#e8c96a;
          animation: blink 1.4s ease-in-out infinite;
        }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }

        .al-title {
          font-size: 1.75rem; font-weight: 900; color: #fff;
          letter-spacing: -0.02em; margin: 0 0 0.375rem; line-height: 1.2;
        }
        .al-subtitle { font-size: 0.8125rem; color: rgba(255,255,255,0.42); margin:0; line-height:1.5; }

        .al-divider {
          height:1px;
          background: linear-gradient(90deg, transparent, rgba(207,168,78,0.2), transparent);
          margin: 1.75rem 2.5rem 0;
        }

        .al-form { padding: 1.75rem 2.5rem 2.25rem; display:flex; flex-direction:column; gap:1.125rem; }
        .al-field { display:flex; flex-direction:column; gap:0.4rem; }
        .al-label { font-size:0.75rem; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; color:rgba(207,168,78,0.8); }

        .al-input-wrap { position:relative; }
        .al-input-icon {
          position:absolute; left:0.875rem; top:50%; transform:translateY(-50%);
          opacity:0.5; pointer-events:none; line-height:1;
        }
        .al-input {
          width:100%; background:rgba(255,255,255,0.06);
          border:1px solid rgba(255,255,255,0.1); border-radius:10px;
          padding:0.75rem 0.875rem 0.75rem 2.75rem;
          font-size:0.9375rem; font-family:'Inter',sans-serif;
          color:#fff; outline:none; box-sizing:border-box;
          transition: border-color 0.2s, background 0.2s, box-shadow 0.2s;
        }
        .al-input::placeholder { color:rgba(255,255,255,0.25); }
        .al-input:focus {
          border-color:rgba(207,168,78,0.5);
          background:rgba(207,168,78,0.06);
          box-shadow:0 0 0 3px rgba(207,168,78,0.12);
        }
        .al-input:-webkit-autofill {
          -webkit-box-shadow:0 0 0 1000px rgba(10,20,45,0.9) inset;
          -webkit-text-fill-color:#fff;
        }

        .al-toggle-pass {
          position:absolute; right:0.875rem; top:50%; transform:translateY(-50%);
          background:none; border:none; cursor:pointer;
          color:rgba(255,255,255,0.4); padding:0; line-height:1; font-size:1rem;
          transition:color 0.2s;
        }
        .al-toggle-pass:hover { color:rgba(207,168,78,0.8); }

        .al-error {
          background:rgba(239,68,68,0.1); border:1px solid rgba(239,68,68,0.25);
          border-radius:8px; padding:0.6rem 0.875rem; font-size:0.8125rem;
          color:#fca5a5; display:flex; align-items:center; gap:0.5rem;
          animation:fadeSlide 0.25s ease;
        }
        @keyframes fadeSlide { from{opacity:0;transform:translateY(-4px)} to{opacity:1;transform:none} }

        .al-security {
          display:flex; align-items:center; justify-content:center; gap:0.5rem;
          font-size:0.6875rem; color:rgba(255,255,255,0.22); margin-top:-0.25rem;
        }
        .al-security::before,.al-security::after {
          content:""; flex:1; height:1px; background:rgba(255,255,255,0.08);
        }

        .al-btn {
          width:100%; padding:0.9rem; border:none; border-radius:10px;
          cursor:pointer; font-family:'Inter',sans-serif;
          font-size:0.9375rem; font-weight:800; letter-spacing:0.02em;
          position:relative; overflow:hidden;
          transition:transform 0.15s, box-shadow 0.2s, opacity 0.2s;
          background:linear-gradient(135deg,#CFA84E 0%,#e8c96a 50%,#CFA84E 100%);
          background-size:200% 100%; color:#0a1628;
          box-shadow:0 6px 24px rgba(207,168,78,0.35); margin-top:0.25rem;
        }
        .al-btn:hover:not(:disabled) {
          transform:translateY(-1px); box-shadow:0 10px 32px rgba(207,168,78,0.5);
          background-position:right center;
        }
        .al-btn:active:not(:disabled) { transform:translateY(0); }
        .al-btn:disabled { opacity:0.7; cursor:not-allowed; }
        .al-btn.success {
          background:linear-gradient(135deg,#10b981,#059669);
          box-shadow:0 6px 24px rgba(16,185,129,0.4); color:#fff;
        }
        .al-btn-shine {
          position:absolute; top:0; left:-100%; width:60%; height:100%;
          background:linear-gradient(90deg,transparent,rgba(255,255,255,0.25),transparent);
          animation:shine 2.5s ease-in-out infinite;
        }
        @keyframes shine { 0%{left:-100%} 40%,100%{left:150%} }

        .al-spinner {
          display:inline-block; width:16px; height:16px;
          border:2px solid rgba(10,22,40,0.3); border-top-color:#0a1628;
          border-radius:50%; animation:spin 0.7s linear infinite;
          vertical-align:middle; margin-right:0.5rem;
        }
        @keyframes spin { to{transform:rotate(360deg)} }

        .al-footer {
          text-align:center; padding:0 2.5rem 1.75rem;
          font-size:0.6875rem; color:rgba(255,255,255,0.18); line-height:1.6;
        }
        .al-footer span { color:rgba(207,168,78,0.45); }

        @media (max-width:520px) {
          .al-root {
            align-items: flex-start;
            padding: 1.25rem 0.75rem;
          }
          .al-card { border-radius:18px; margin: auto 0; }
          .al-header { padding:1.75rem 1.25rem 0; }
          .al-form { padding:1.25rem 1.25rem 1.75rem; }
          .al-divider { margin:1.25rem 1.25rem 0; }
          .al-footer { padding:0 1.25rem 1.25rem; }
          .al-title { font-size:1.4rem; }
        }
      `}</style>

      <AnimatedBackground />

      <div className="al-root">
        <div className={`al-card${shake ? " shake" : ""}`}>
          <div className="al-topbar" />

          {/* Header */}
          <div className="al-header">
            <div className="al-logo-ring">
              <img src={logoImg} alt="OARL Logo" />
            </div>
            <div className="al-badge">Secure Admin Portal</div>
            <h1 className="al-title">Administrator Access</h1>
            <p className="al-subtitle">
              Olorunayo Afigbeirinajo Recruitment Limited<br />
              CRM &amp; Operations Command Centre
            </p>
          </div>

          <div className="al-divider" />

          {/* Form */}
          <form className="al-form" onSubmit={handleSubmit} autoComplete="off">
            {redirectNotice && (
              <div style={{
                background: "rgba(207,168,78,0.12)",
                border: "1px solid rgba(207,168,78,0.35)",
                borderRadius: "8px",
                padding: "0.75rem 1rem",
                color: "#f3e8c9",
                fontSize: "0.8125rem",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem"
              }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#CFA84E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                {redirectNotice}
              </div>
            )}

            {lockoutRemaining > 0 && (
              <div style={{
                background: "rgba(239,68,68,0.15)",
                border: "1px solid rgba(239,68,68,0.35)",
                borderRadius: "8px",
                padding: "0.75rem 1rem",
                color: "#fca5a5",
                fontSize: "0.8125rem",
                textAlign: "center"
              }}>
                <strong>Security Lockout Active</strong><br />
                Excessive failed attempts. Try again in {Math.floor(lockoutRemaining / 60)}m {String(lockoutRemaining % 60).padStart(2, "0")}s
              </div>
            )}

            {/* Email */}
            <div className="al-field">
              <label className="al-label" htmlFor="admin-email">Admin Email</label>
              <div className="al-input-wrap">
                <span className="al-input-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(207,168,78,0.8)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </span>
                <input
                  id="admin-email"
                  className="al-input"
                  type="email"
                  required
                  disabled={lockoutRemaining > 0 || loading}
                  autoComplete="off"
                  placeholder="Enter administrator email"
                  value={email}
                  onChange={e => { setEmail(e.target.value); setError(""); }}
                />
              </div>
            </div>

            {/* Password */}
            <div className="al-field">
              <label className="al-label" htmlFor="admin-password">Secure Password</label>
              <div className="al-input-wrap">
                <span className="al-input-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(207,168,78,0.8)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                </span>
                <input
                  id="admin-password"
                  className="al-input"
                  type={showPass ? "text" : "password"}
                  required
                  disabled={lockoutRemaining > 0 || loading}
                  autoComplete="new-password"
                  placeholder="Enter secure password"
                  value={password}
                  onChange={e => { setPassword(e.target.value); setError(""); }}
                  style={{ paddingRight: "2.75rem" }}
                />
                <button
                  type="button"
                  className="al-toggle-pass"
                  disabled={lockoutRemaining > 0}
                  onClick={() => setShowPass(v => !v)}
                  aria-label={showPass ? "Hide password" : "Show password"}
                >
                  {showPass ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                      <line x1="1" y1="1" x2="23" y2="23"/>
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="al-error" role="alert">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fca5a5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink:0 }}>
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="8" x2="12" y2="12"/>
                  <line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                {error}
              </div>
            )}

            {/* Security */}
            <div className="al-security">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="rgba(207,168,78,0.45)" stroke="none">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
              </svg>
              256-bit encrypted · restricted access only
            </div>

            {/* Submit */}
            <button
              id="admin-login-btn"
              type="submit"
              className={`al-btn${success ? " success" : ""}`}
              disabled={loading || lockoutRemaining > 0}
            >
              {lockoutRemaining > 0 && (
                <>Locked ({Math.floor(lockoutRemaining / 60)}m {lockoutRemaining % 60}s)</>
              )}
              {!loading && !success && lockoutRemaining <= 0 && (
                <>
                  <div className="al-btn-shine" />
                  Authenticate &amp; Enter CRM
                </>
              )}
              {loading && !success && (
                <><span className="al-spinner" />Verifying Credentials...</>
              )}
              {success && (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ verticalAlign:"middle", marginRight:"0.375rem" }}>
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  Access Granted — Redirecting...
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="al-footer">
            Olorunayo Afigbeirinajo Recruitment Limited<br />
            <span>Authorised Personnel Only</span> · Awoyaya, Ibeju-Lekki, Lagos, Nigeria
          </div>
        </div>
      </div>
    </>
  );
}
