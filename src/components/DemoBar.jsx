import React from "react";
import { Link, useLocation } from "react-router-dom";
import { usePlatform } from "../context/PlatformContext";
import { DEMO_PRESETS } from "../data";
import { Icon } from "./Icons";

export default function DemoBar() {
  const { activeRole, setActiveRole, loadDemoPreset, currentCandidate } = usePlatform();
  const location = useLocation();

  return (
    <div style={{
      background: "rgba(4, 8, 18, 0.92)",
      backdropFilter: "blur(16px) saturate(180%)",
      WebkitBackdropFilter: "blur(16px) saturate(180%)",
      borderBottom: "1px solid rgba(207, 168, 78, 0.2)",
      padding: "0.425rem 1.5rem",
      fontSize: "0.75rem",
      color: "var(--slate-300)",
      position: "relative",
      zIndex: 999,
    }}>
      <div style={{ maxWidth: "1440px", margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "0.75rem" }}>

        {/* Left: Brand Badge */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <span style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.35rem",
            padding: "0.175rem 0.625rem",
            borderRadius: "20px",
            background: "rgba(207, 168, 78, 0.14)",
            border: "1px solid rgba(207, 168, 78, 0.35)",
            color: "var(--gold-400)",
            fontWeight: 700,
            fontSize: "0.6875rem",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            boxShadow: "0 0 10px rgba(207, 168, 78, 0.1)",
          }}>
            <Icon name="shieldCheck" size={13} /> Official Ecosystem Simulator
          </span>

          <span style={{ color: "var(--slate-500)", fontSize: "0.6875rem" }}>
            Mode: <strong style={{ color: "var(--slate-200)", textTransform: "capitalize" }}>{activeRole}</strong>
            {activeRole === "candidate" && currentCandidate && (
              <span style={{ color: "var(--gold-400)" }}> · {currentCandidate.account?.fullName}</span>
            )}
          </span>
        </div>

        {/* Right: Pipeline & Portal Quick Switchers */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", flexWrap: "wrap" }}>
          <span style={{ fontSize: "0.6875rem", color: "var(--slate-500)", marginRight: "0.25rem" }}>Pipeline:</span>

          {DEMO_PRESETS.map((preset) => {
            const isActive = currentCandidate?.account?.fullName === preset.data.account.fullName && activeRole === "candidate";
            return (
              <button
                key={preset.id}
                onClick={() => loadDemoPreset(preset.id)}
                style={{
                  background: isActive ? "rgba(207, 168, 78, 0.2)" : "rgba(255, 255, 255, 0.05)",
                  backdropFilter: "blur(6px)",
                  color: isActive ? "var(--gold-300)" : "var(--slate-300)",
                  border: "1px solid " + (isActive ? "rgba(207, 168, 78, 0.5)" : "rgba(255, 255, 255, 0.1)"),
                  padding: "0.175rem 0.55rem",
                  borderRadius: "6px",
                  fontSize: "0.6875rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.15s ease",
                }}
              >
                {preset.label}
              </button>
            );
          })}

          <div style={{ width: "1px", height: "14px", background: "rgba(255,255,255,0.15)", margin: "0 0.35rem" }} />

          {/* Portal Links */}
          {[
            { to: "/candidate/dashboard", role: "candidate", label: "Candidate Portal", icon: "user", color: "var(--gold-400)" },
            { to: "/employer/dashboard", role: "employer", label: "Employer ATS", icon: "building", color: "#34d399" },
            { to: "/admin/dashboard", role: "admin", label: "Admin CRM", icon: "shield", color: "#fca5a5" },
          ].map((item) => {
            const isActive = location.pathname.startsWith("/" + item.role);
            return (
              <Link
                key={item.role}
                to={item.to}
                onClick={() => setActiveRole(item.role)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.25rem",
                  padding: "0.175rem 0.55rem",
                  borderRadius: "6px",
                  background: isActive ? "rgba(255,255,255,0.08)" : "transparent",
                  color: isActive ? item.color : "var(--slate-400)",
                  fontSize: "0.6875rem",
                  fontWeight: 600,
                  transition: "all 0.15s ease",
                }}
              >
                <Icon name={item.icon} size={12} /> {item.label}
              </Link>
            );
          })}
        </div>

      </div>
    </div>
  );
}
