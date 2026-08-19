import React from "react";
import { Link } from "react-router-dom";
import { COMPANY_INFO } from "../data";
import { Icon } from "./Icons";
import heroBg from "C:/Users/Hp/.gemini/antigravity-ide/brain/bd50a6a4-b290-4e15-84d2-dc74b00a4ae2/hero_airport_bg_1786978692198.jpg";

/** Minimal top-level page hero used on interior pages */
export default function PageHero({ eyebrow, title, description, children }) {
  return (
    <section style={{
      position: "relative",
      background: "linear-gradient(135deg, #040812 0%, #081224 55%, #122442 100%)",
      color: "#ffffff",
      padding: "5.5rem 0 4rem 0",
      overflow: "hidden",
      borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
    }}>
      {/* Background Image Texture */}
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center 20%",
        opacity: 0.18,
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(180deg, rgba(4, 8, 18, 0.85) 0%, rgba(4, 8, 18, 0.95) 100%)",
        pointerEvents: "none",
      }} />
      {/* Ambient glow orb */}
      <div style={{
        position: "absolute",
        top: "-20%",
        right: "8%",
        width: "400px",
        height: "400px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(207, 168, 78, 0.14) 0%, rgba(207, 168, 78, 0) 70%)",
        filter: "blur(60px)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute",
        bottom: "-10%",
        left: "5%",
        width: "300px",
        height: "300px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(16, 185, 129, 0.1) 0%, rgba(16, 185, 129, 0) 70%)",
        filter: "blur(70px)",
        pointerEvents: "none",
      }} />

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        {/* Breadcrumb */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.78125rem", color: "var(--slate-400)", marginBottom: "1.5rem" }}>
          <Link to="/" style={{ color: "var(--slate-400)", transition: "color 0.15s" }}>Home</Link>
          <Icon name="chevronRight" size={12} color="var(--slate-500)" />
          <span style={{ color: "var(--gold-400)" }}>{title}</span>
        </div>

        {eyebrow && (
          <span className="eyebrow" style={{ marginBottom: "1rem" }}>{eyebrow}</span>
        )}

        <h1 style={{
          fontSize: "clamp(2rem, 4.5vw, 3.25rem)",
          fontWeight: 800,
          color: "#ffffff",
          letterSpacing: "-0.025em",
          lineHeight: 1.15,
          marginBottom: description ? "1.25rem" : 0,
          maxWidth: "800px",
        }}>
          {title}
        </h1>

        {description && (
          <p style={{
            fontSize: "1.125rem",
            color: "var(--slate-300)",
            lineHeight: 1.7,
            maxWidth: "680px",
          }}>
            {description}
          </p>
        )}

        {children}
      </div>
    </section>
  );
}
