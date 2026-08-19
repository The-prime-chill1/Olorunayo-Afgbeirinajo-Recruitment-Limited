import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { usePlatform } from "../context/PlatformContext";
import { COMPANY_INFO } from "../data";
import { Icon } from "./Icons";
import NotificationDropdown from "./NotificationDropdown";
import ChatDrawer from "./ChatDrawer";
import logoImg from "../assets/logo.jpeg";

const NAV_LINKS = [
  { to: "/", label: "Home", icon: "home" },
  { to: "/jobs", label: "Jobs", icon: "briefcase" },
  { to: "/services", label: "Services", icon: "grid" },
  { to: "/industries", label: "Industries", icon: "briefcase" },
  { to: "/for-employers", label: "For Employers", icon: "building" },
  { to: "/about", label: "About Us", icon: "users" },
  { to: "/contact", label: "Contact", icon: "mail" },
];


const PORTAL_LINKS = [
  { to: "/candidate/login", label: "Candidate Portal", icon: "user", color: "#22c55e" },
  { to: "/employer/dashboard", label: "Employer Portal", icon: "briefcase", color: "#38bdf8" },
  { to: "/admin/dashboard", label: "Admin CRM", icon: "shieldCheck", color: "#a855f7" },
];

export default function Navbar() {
  const { currentCandidate, activeRole, setActiveRole } = usePlatform();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  const isAdmin = activeRole === "admin";

  const unread = currentCandidate?.notifications?.filter((n) => !n.read)?.length || 0;

  // Close mobile nav on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile nav is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/jobs?q=${encodeURIComponent(searchQuery.trim())}`);
      setMobileOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <>
      {/* ══════════════════ MAIN HEADER ══════════════════ */}
      <header className="main-header">
        <div className="header-inner">
          {/* Logo */}
          <Link to="/" className="header-logo">
            <img src={logoImg} alt="Olorunayo Afigbeirinajo Recruitment Limited" className="header-logo-img" />
            <div className="header-logo-text">
              <span className="header-logo-name">OLORUNAYO AFIGBEIRINAJO</span>
              <span className="header-logo-sub">Recruitment Limited</span>
            </div>
          </Link>

          {/* Desktop nav links */}
          <nav className="desk-nav">
            {NAV_LINKS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) => "desk-nav-link" + (isActive ? " active" : "")}
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop search */}
          <form className="desk-search" onSubmit={handleSearchSubmit}>
            <Icon name="search" size={14} color="#94a3b8" />
            <input
              type="text"
              placeholder="Search jobs..."
              className="desk-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>

          {/* Header Right Actions */}
          <div className="header-actions">
            {/* Desktop Auth Links — hidden for Admin */}
            {!isAdmin && (
              <>
                <Link to="/candidate/login" className="header-signin">Sign In</Link>
                <Link to="/candidate/register" onClick={() => setActiveRole("candidate")} className="header-join">
                  Join Now
                </Link>
              </>
            )}

            {/* Admin Sign Out button */}
            {isAdmin && (
              <button
                onClick={() => { setActiveRole("candidate"); navigate("/admin"); }}
                style={{
                  display: "inline-flex", alignItems: "center", gap: "0.4rem",
                  background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.35)",
                  color: "#fca5a5", borderRadius: "8px", padding: "0.35rem 0.875rem",
                  fontSize: "0.8125rem", fontWeight: 700, cursor: "pointer", transition: "all 0.2s",
                }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(239,68,68,0.22)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(239,68,68,0.12)"; }}
                title="Sign out of Admin CRM"
              >
                <Icon name="logOut" size={14} />
                Sign Out
              </button>
            )}

            {/* Notification Bell */}
            <div style={{ position: "relative" }}>
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="header-icon-btn"
                aria-label="Notifications"
                title="Notifications"
              >
                <Icon name="bell" size={17} />
                {unread > 0 && <span className="notif-badge">{unread}</span>}
              </button>
              <NotificationDropdown isOpen={notifOpen} onClose={() => setNotifOpen(false)} />
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileOpen(true)}
              className="mobile-burger-btn"
              aria-label="Open Navigation Menu"
              title="Menu"
            >
              <Icon name="menu" size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* ══════════════════ MOBILE DRAWER OVERLAY ══════════════════ */}
      {mobileOpen && (
        <div
          className="mob-drawer-overlay"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* ══════════════════ MODERN MOBILE DRAWER ══════════════════ */}
      <aside className={`mob-drawer ${mobileOpen ? "open" : ""}`} aria-label="Mobile Navigation">
        {/* Drawer Header */}
        <div className="mob-drawer-header">
          <div className="mob-drawer-brand">
            <img src={logoImg} alt="Logo" className="mob-drawer-logo" />
            <div className="mob-drawer-brand-text">
              <span className="mob-drawer-title">OLORUNAYO</span>
              <span className="mob-drawer-subtitle">Recruitment Limited</span>
            </div>
          </div>
          <button
            className="mob-drawer-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <Icon name="x" size={20} />
          </button>
        </div>

        <div className="mob-drawer-body">
          {/* Search Bar */}
          <form className="mob-drawer-search" onSubmit={handleSearchSubmit}>
            <Icon name="search" size={16} color="#94a3b8" />
            <input
              type="text"
              placeholder="Search jobs, industries, roles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="mob-drawer-search-input"
            />
            {searchQuery && (
              <button
                type="submit"
                className="mob-drawer-search-btn"
              >
                <Icon name="arrowRight" size={14} />
              </button>
            )}
          </form>

          {/* Quick CTA Actions — hidden for Admin */}
          {!isAdmin && (
            <div className="mob-quick-actions">
              <Link
                to="/candidate/register"
                className="mob-btn-primary"
                onClick={() => { setActiveRole("candidate"); setMobileOpen(false); }}
              >
                <Icon name="userPlus" size={16} />
                <span>Join / Register Now</span>
              </Link>
              <Link
                to="/candidate/login"
                className="mob-btn-secondary"
                onClick={() => setMobileOpen(false)}
              >
                <Icon name="logIn" size={16} />
                <span>Sign In</span>
              </Link>
            </div>
          )}

          {/* Admin Sign Out — shown only for Admin in mobile drawer */}
          {isAdmin && (
            <div className="mob-quick-actions">
              <button
                className="mob-btn-secondary"
                style={{ width: "100%", background: "rgba(239,68,68,0.12)", borderColor: "rgba(239,68,68,0.35)", color: "#fca5a5" }}
                onClick={() => { setActiveRole("candidate"); setMobileOpen(false); navigate("/admin"); }}
              >
                <Icon name="logOut" size={16} />
                <span>Sign Out of Admin CRM</span>
              </button>
            </div>
          )}

          {/* Navigation Links */}
          <div className="mob-menu-group">
            <span className="mob-menu-header">MAIN NAVIGATION</span>
            <div className="mob-nav-list">
              {NAV_LINKS.map(({ to, label, icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === "/"}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) => `mob-nav-link ${isActive ? "active" : ""}`}
                >
                  <span className="mob-nav-icon-wrap">
                    <Icon name={icon} size={18} />
                  </span>
                  <span className="mob-nav-text">{label}</span>
                  <Icon name="chevronRight" size={14} className="mob-nav-arrow" />
                </NavLink>
              ))}
            </div>
          </div>

          {/* Portals Section */}
          <div className="mob-menu-group">
            <span className="mob-menu-header">SECURE PORTALS</span>
            <div className="mob-nav-list">
              {PORTAL_LINKS.map(({ to, label, icon, color }) => (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMobileOpen(false)}
                  className="mob-nav-link mob-portal-link"
                >
                  <span className="mob-nav-icon-wrap" style={{ background: `${color}18`, color }}>
                    <Icon name={icon} size={18} />
                  </span>
                  <span className="mob-nav-text">{label}</span>
                  <span className="mob-portal-badge">Access</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Live Chat Support Option */}
          <div className="mob-support-card">
            <div className="mob-support-header">
              <div className="mob-support-icon">
                <Icon name="messageSquare" size={18} color="#22c55e" />
              </div>
              <div>
                <strong className="mob-support-title">Need Immediate Help?</strong>
                <p className="mob-support-desc">Talk directly with our international recruitment team.</p>
              </div>
            </div>
            <button
              onClick={() => { setMobileOpen(false); setChatOpen(true); }}
              className="mob-support-btn"
            >
              <Icon name="messageSquare" size={15} />
              <span>Launch Live Support Chat</span>
            </button>
          </div>
        </div>

        {/* Drawer Footer */}
        <div className="mob-drawer-footer">
          <div className="mob-footer-contact">
            <span>Hotline: {COMPANY_INFO.phone} · WhatsApp: {COMPANY_INFO.whatsapp}</span>
            <span>{COMPANY_INFO.address}</span>
          </div>
        </div>
      </aside>

      <ChatDrawer isOpen={chatOpen} onClose={() => setChatOpen(false)} />

      <style>{`
        /* ═══════════ HEADER BASE ═══════════ */
        .main-header {
          background: #ffffff;
          border-bottom: 1px solid #e2e8f0;
          box-shadow: 0 1px 6px rgba(0,0,0,0.05);
          position: sticky;
          top: 0;
          z-index: 900;
        }
        .header-inner {
          max-width: 1260px;
          margin: 0 auto;
          padding: 0 1.25rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 68px;
          gap: 0.75rem;
        }

        /* ═══════════ LOGO ═══════════ */
        .header-logo {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          text-decoration: none;
          flex-shrink: 1;
          min-width: 0;
        }
        .header-logo-img {
          height: 42px;
          width: auto;
          object-fit: contain;
          border-radius: 6px;
          flex-shrink: 0;
        }
        .header-logo-text {
          display: flex;
          flex-direction: column;
          line-height: 1.15;
          min-width: 0;
        }
        .header-logo-name {
          color: #064e3b;
          font-weight: 800;
          font-size: 0.8125rem;
          letter-spacing: -0.01em;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .header-logo-sub {
          color: #059669;
          font-size: 0.625rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          white-space: nowrap;
        }

        /* ═══════════ DESKTOP NAV ═══════════ */
        .desk-nav {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          flex: 1;
          justify-content: center;
        }
        .desk-nav-link {
          color: #475569;
          font-weight: 500;
          font-size: 0.875rem;
          padding: 0.4rem 0.65rem;
          border-radius: 9999px;
          background: transparent;
          transition: all 0.15s ease;
          white-space: nowrap;
          text-decoration: none;
        }
        .desk-nav-link:hover { color: #15803d; background: #f0fdf4; }
        .desk-nav-link.active { color: #15803d; font-weight: 700; background: #f0fdf4; }

        /* ═══════════ DESKTOP SEARCH ═══════════ */
        .desk-search {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          background: #f1f5f9;
          border-radius: 9999px;
          padding: 0.35rem 0.85rem;
          border: 1px solid #e2e8f0;
          width: 150px;
          flex-shrink: 0;
        }
        .desk-search-input {
          border: none;
          background: transparent;
          outline: none;
          font-size: 0.8125rem;
          width: 100%;
          color: #334155;
        }

        /* ═══════════ HEADER ACTIONS ═══════════ */
        .header-actions {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-shrink: 0;
        }
        .header-signin {
          color: #334155;
          font-size: 0.875rem;
          font-weight: 600;
          padding: 0.4rem 0.6rem;
          transition: color 0.15s ease;
          white-space: nowrap;
          text-decoration: none;
        }
        .header-signin:hover { color: #15803d; }
        .header-join {
          background: #15803d;
          color: #ffffff;
          font-size: 0.875rem;
          font-weight: 700;
          padding: 0.5rem 1.15rem;
          border-radius: 9999px;
          box-shadow: 0 2px 8px rgba(21, 128, 61, 0.25);
          transition: all 0.15s ease;
          white-space: nowrap;
          text-decoration: none;
        }
        .header-join:hover { background: #166534; transform: translateY(-1px); }
        .header-icon-btn {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 50%;
          width: 38px;
          height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #475569;
          cursor: pointer;
          position: relative;
          transition: all 0.15s ease;
        }
        .header-icon-btn:hover { background: #f0fdf4; color: #15803d; border-color: #86efac; }
        .notif-badge {
          position: absolute;
          top: -2px;
          right: -2px;
          background: #ef4444;
          color: #fff;
          font-size: 0.625rem;
          font-weight: 800;
          min-width: 16px;
          height: 16px;
          padding: 0 3px;
          border-radius: 9999px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid #ffffff;
        }

        /* ═══════════ MOBILE HAMBURGER BUTTON ═══════════ */
        .mobile-burger-btn {
          display: none;
          background: #f1f5f9;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          width: 38px;
          height: 38px;
          cursor: pointer;
          color: #1e293b;
          align-items: center;
          justify-content: center;
          transition: all 0.15s ease;
          flex-shrink: 0;
        }
        .mobile-burger-btn:hover { background: #f0fdf4; color: #15803d; border-color: #86efac; }

        /* ═══════════ MOBILE OVERLAY ═══════════ */
        .mob-drawer-overlay {
          position: fixed;
          inset: 0;
          background: rgba(15, 23, 42, 0.65);
          backdrop-filter: blur(4px);
          z-index: 1200;
          animation: mobFadeIn 0.25s ease-out forwards;
        }

        /* ═══════════ MOBILE SLIDE-OUT DRAWER ═══════════ */
        .mob-drawer {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          width: 88vw;
          max-width: 380px;
          background: #0b1329;
          color: #f8fafc;
          z-index: 1250;
          display: flex;
          flex-direction: column;
          box-shadow: -8px 0 32px rgba(0,0,0,0.5);
          transform: translateX(100%);
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .mob-drawer.open {
          transform: translateX(0);
        }

        /* ═══════════ DRAWER HEADER ═══════════ */
        .mob-drawer-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.15rem 1.25rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(255, 255, 255, 0.02);
        }
        .mob-drawer-brand {
          display: flex;
          align-items: center;
          gap: 0.65rem;
        }
        .mob-drawer-logo {
          height: 36px;
          width: auto;
          border-radius: 6px;
        }
        .mob-drawer-brand-text {
          display: flex;
          flex-direction: column;
          line-height: 1.2;
        }
        .mob-drawer-title {
          font-size: 0.875rem;
          font-weight: 800;
          color: #ffffff;
          letter-spacing: -0.01em;
        }
        .mob-drawer-subtitle {
          font-size: 0.625rem;
          font-weight: 600;
          color: #34d399;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }
        .mob-drawer-close {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 8px;
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #94a3b8;
          cursor: pointer;
          transition: all 0.15s ease;
        }
        .mob-drawer-close:hover {
          background: rgba(255, 255, 255, 0.15);
          color: #ffffff;
        }

        /* ═══════════ DRAWER BODY ═══════════ */
        .mob-drawer-body {
          flex: 1;
          overflow-y: auto;
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        /* Search input inside drawer */
        .mob-drawer-search {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 10px;
          padding: 0.55rem 0.85rem;
          transition: border-color 0.15s ease;
        }
        .mob-drawer-search:focus-within {
          border-color: #22c55e;
          background: rgba(255, 255, 255, 0.09);
        }
        .mob-drawer-search-input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: #ffffff;
          font-size: 0.875rem;
        }
        .mob-drawer-search-input::placeholder {
          color: #64748b;
        }
        .mob-drawer-search-btn {
          background: #15803d;
          border: none;
          color: #ffffff;
          border-radius: 6px;
          width: 26px;
          height: 26px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        /* Quick Action CTAs */
        .mob-quick-actions {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.6rem;
        }
        .mob-btn-primary {
          background: linear-gradient(135deg, #15803d 0%, #166534 100%);
          color: #ffffff;
          padding: 0.65rem 0.75rem;
          border-radius: 10px;
          font-size: 0.8125rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          text-decoration: none;
          box-shadow: 0 4px 12px rgba(21, 128, 61, 0.35);
          text-align: center;
        }
        .mob-btn-secondary {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: #e2e8f0;
          padding: 0.65rem 0.75rem;
          border-radius: 10px;
          font-size: 0.8125rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          text-decoration: none;
        }

        /* Menu Groups */
        .mob-menu-group {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }
        .mob-menu-header {
          font-size: 0.6875rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: #64748b;
          text-transform: uppercase;
          padding: 0 0.25rem;
        }
        .mob-nav-list {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }
        .mob-nav-link {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.65rem 0.75rem;
          border-radius: 10px;
          color: #cbd5e1;
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 500;
          transition: all 0.15s ease;
        }
        .mob-nav-link:hover {
          background: rgba(255, 255, 255, 0.06);
          color: #ffffff;
        }
        .mob-nav-link.active {
          background: #15803d;
          color: #ffffff;
          font-weight: 600;
        }
        .mob-nav-icon-wrap {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.06);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #94a3b8;
          flex-shrink: 0;
        }
        .mob-nav-link.active .mob-nav-icon-wrap {
          background: rgba(255, 255, 255, 0.2);
          color: #ffffff;
        }
        .mob-nav-text {
          flex: 1;
        }
        .mob-nav-arrow {
          color: #475569;
        }
        .mob-nav-link.active .mob-nav-arrow {
          color: #ffffff;
        }

        /* Portal Links */
        .mob-portal-badge {
          font-size: 0.6875rem;
          font-weight: 600;
          color: #94a3b8;
          background: rgba(255, 255, 255, 0.06);
          padding: 0.15rem 0.45rem;
          border-radius: 6px;
        }

        /* Support Assistance Card */
        .mob-support-card {
          background: linear-gradient(135deg, rgba(21, 128, 61, 0.15) 0%, rgba(15, 23, 42, 0.6) 100%);
          border: 1px solid rgba(34, 197, 94, 0.25);
          border-radius: 12px;
          padding: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .mob-support-header {
          display: flex;
          align-items: flex-start;
          gap: 0.65rem;
        }
        .mob-support-icon {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: rgba(34, 197, 94, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .mob-support-title {
          font-size: 0.8125rem;
          color: #ffffff;
          display: block;
        }
        .mob-support-desc {
          font-size: 0.75rem;
          color: #94a3b8;
          margin: 0.15rem 0 0 0;
          line-height: 1.3;
        }
        .mob-support-btn {
          background: #22c55e;
          color: #064e3b;
          border: none;
          border-radius: 8px;
          padding: 0.55rem 0.85rem;
          font-size: 0.8125rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          cursor: pointer;
          transition: background 0.15s ease;
        }
        .mob-support-btn:hover {
          background: #4ade80;
        }

        /* Drawer Footer */
        .mob-drawer-footer {
          padding: 1rem 1.25rem;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(255, 255, 255, 0.02);
        }
        .mob-footer-contact {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
          font-size: 0.6875rem;
          color: #64748b;
        }

        /* ═══════════ RESPONSIVE BREAKPOINTS ═══════════ */
        @media (max-width: 1080px) {
          .desk-nav { display: none; }
          .desk-search { display: none; }
          .header-signin { display: none; }
          .header-join { display: none; }
          .mobile-burger-btn { display: flex; }
          .header-logo-name { font-size: 0.75rem; }
        }
        @media (max-width: 540px) {
          .header-inner { padding: 0 0.85rem; height: 62px; }
          .header-logo-img { height: 36px; }
          .header-logo-name { font-size: 0.725rem; }
          .header-logo-sub { font-size: 0.5625rem; }
          .header-icon-btn { width: 34px; height: 34px; }
          .mobile-burger-btn { width: 34px; height: 34px; }
        }
        @media (max-width: 380px) {
          .header-logo-sub { display: none; }
        }

        /* Hide mobile drawer on large desktop */
        @media (min-width: 1081px) {
          .mob-drawer, .mob-drawer-overlay { display: none !important; }
          .mobile-burger-btn { display: none !important; }
        }

        @keyframes mobFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </>
  );
}

