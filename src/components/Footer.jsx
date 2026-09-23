import React from "react";
import { Link } from "react-router-dom";
import { COMPANY_INFO, SERVICES, SOCIAL_LINKS } from "../data";
import { Icon } from "./Icons";
import logoImg from "../assets/logo.jpeg";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="site-footer">
      {/* Pre-Footer Action Banner */}
      <div className="footer-pre-banner">
        <div className="container">
          <div className="footer-cta-card">
            <div className="footer-cta-text">
              <span className="footer-cta-badge">
                <Icon name="shieldCheck" size={14} color="#22c55e" />
                Verified International Recruitment
              </span>
              <h3 className="footer-cta-title">
                Ready to take your professional career global?
              </h3>
              <p className="footer-cta-desc">
                Begin your 12-stage candidate assessment, international CV enhancement, and employer matchmaking today.
              </p>
            </div>
            <div className="footer-cta-actions">
              <Link to="/candidate/register" className="footer-btn-primary">
                <span>Start Candidate Registration</span>
                <Icon name="arrowRight" size={16} />
              </Link>
              <Link to="/contact" className="footer-btn-outline">
                <span>Speak with an Advisor</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Navigation */}
      <div className="footer-main-content">
        <div className="container">
          <div className="footer-columns-grid">
            
            {/* Col 1: Brand, Contact & Social Media */}
            <div className="footer-col-main">
              <Link to="/" className="footer-brand-logo">
                <img
                  src={logoImg}
                  alt="Olorunayo Afigbeirinajo Recruitment Limited"
                  className="footer-logo-img"
                />
                <div className="footer-brand-text">
                  <span className="footer-brand-name">OLORUNAYO AFIGBEIRINAJO</span>
                  <span className="footer-brand-tagline">Recruitment Limited</span>
                </div>
              </Link>

              <p className="footer-company-mission">
                <strong>Connecting Talent with Global Opportunities.</strong> PEOPLE | OPPORTUNITIES | GLOBAL IMPACT. Delivering reliable, ethical and people-centred international recruitment solutions.
              </p>

              {/* Fast Direct Contacts */}
              <div className="footer-contact-block">
                <a href={COMPANY_INFO.whatsappLink || `https://wa.me/${COMPANY_INFO.whatsapp.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="footer-contact-link">
                  <span className="footer-icon-circle"><Icon name="messageSquare" size={14} /></span>
                  <span>{COMPANY_INFO.whatsapp} (London UK WhatsApp)</span>
                </a>
                <a href={`tel:${COMPANY_INFO.phone.replace(/[^0-9+]/g, '')}`} className="footer-contact-link">
                  <span className="footer-icon-circle"><Icon name="phone" size={14} /></span>
                  <span>{COMPANY_INFO.phone} (UK Helpline)</span>
                </a>
                <a href={`tel:${(COMPANY_INFO.nigeriaPhone || "+2349132168169").replace(/[^0-9+]/g, '')}`} className="footer-contact-link">
                  <span className="footer-icon-circle"><Icon name="phoneCall" size={14} /></span>
                  <span>+234 913 216 8169 | +234 803 270 4759 (Nigeria)</span>
                </a>
                <a href={`mailto:${COMPANY_INFO.supportEmail}`} className="footer-contact-link">
                  <span className="footer-icon-circle"><Icon name="mail" size={14} /></span>
                  <span>{COMPANY_INFO.supportEmail}</span>
                </a>
                <a href={COMPANY_INFO.websiteUrl || "https://www.olorunayorecruitment.org"} target="_blank" rel="noopener noreferrer" className="footer-contact-link">
                  <span className="footer-icon-circle"><Icon name="globe" size={14} /></span>
                  <span>{COMPANY_INFO.website || "www.olorunayorecruitment.org"}</span>
                </a>
                <div className="footer-contact-link">
                  <span className="footer-icon-circle"><Icon name="mapPin" size={14} /></span>
                  <span>{COMPANY_INFO.address}</span>
                </div>
              </div>

              {/* Official Social Media Channels */}
              <div className="footer-socials-wrapper">
                <span className="footer-socials-label">Official Social Channels</span>
                <div className="footer-social-icons">
                  {SOCIAL_LINKS.map((soc) => (
                    <a
                      key={soc.platform}
                      href={soc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-social-btn"
                      title={`${soc.platform}: ${soc.handle}`}
                      aria-label={`${soc.platform} @${soc.handle}`}
                    >
                      <Icon name={soc.icon} size={15} color={soc.color} />
                    </a>
                  ))}
                </div>
                <div className="footer-socials-handle-hint">
                  Follow us on all platforms: <strong>@olorunayorecruitment</strong>
                </div>
              </div>
            </div>

            {/* Col 2: Services & Solutions */}
            <div className="footer-col-nav">
              <h4 className="footer-heading">Services & Pathways</h4>
              <ul className="footer-links">
                {SERVICES.map((s) => (
                  <li key={s.slug}>
                    <Link to={`/services/${s.slug}`}>{s.name}</Link>
                  </li>
                ))}
                <li>
                  <Link to="/industries" className="footer-link-accent">
                    Supported Industries (28+ Sectors)
                  </Link>
                </li>
                <li>
                  <Link to="/global-opportunities">
                    Global Destination Pathways
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 3: Candidate & Portals */}
            <div className="footer-col-nav">
              <h4 className="footer-heading">Candidate & Portals</h4>
              <ul className="footer-links">
                <li>
                  <Link to="/candidate/dashboard">12-Stage Candidate Portal</Link>
                </li>
                <li>
                  <Link to="/candidate/register">Register New Application</Link>
                </li>
                <li>
                  <Link to="/candidate/login">Candidate Portal Login</Link>
                </li>
                <li>
                  <Link to="/candidate/payment">£300 Consultation & Assessment Fee</Link>
                </li>
                <li>
                  <Link to="/jobs">Search Open Job Vacancies</Link>
                </li>
                <li>
                  <Link to="/employer/dashboard">Employer Talent Portal</Link>
                </li>
                <li>
                  <Link to="/admin/dashboard">Administrative CRM</Link>
                </li>
              </ul>
            </div>

            {/* Col 4: Corporate & Leadership */}
            <div className="footer-col-nav">
              <h4 className="footer-heading">Corporate & Trust</h4>
              <ul className="footer-links">
                <li>
                  <Link to="/about">About the Organization</Link>
                </li>
                <li>
                  <Link to="/how-it-works">How the Process Works</Link>
                </li>
                <li>
                  <Link to="/why-choose-us">Why Choose Us</Link>
                </li>
                <li>
                  <Link to="/faq">Frequently Asked Questions</Link>
                </li>
                <li>
                  <Link to="/contact">Contact & Inquiry Desk</Link>
                </li>
              </ul>

              {/* Founder Signature Badge */}
              <div className="footer-leadership-badge">
                <span className="footer-lead-title">Leadership & Governance</span>
                <strong className="footer-lead-name">{COMPANY_INFO.founder.name}</strong>
                <span className="footer-lead-role">{COMPANY_INFO.founder.role}</span>
              </div>
            </div>

          </div>

          {/* Ethical Disclaimer Notice */}
          <div className="footer-ethical-notice">
            <Icon name="shieldCheck" size={18} color="#10b981" className="footer-notice-icon" />
            <p className="footer-notice-text">
              <strong>Ethical Recruitment Notice:</strong> {COMPANY_INFO.name} operates in strict compliance with international ethical recruitment principles. 
              The £300 consultation fee covers verified profile evaluation, professional CV restructuring, skill assessments, and employer submissions. 
              Payment does not guarantee job placement or visa issuance. Hiring decisions rest solely with sponsoring employers, and visa outcomes are under the jurisdiction of sovereign government authorities.
            </p>
          </div>

          {/* Bottom Bar */}
          <div className="footer-bottom-bar">
            <div className="footer-copy-group">
              <div className="footer-copy">
                © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
              </div>
              <div className="footer-powered-by">
                Built and powered by{" "}
                <a
                  href="https://chilltechltd.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-powered-link"
                >
                  chilltechltd.com
                </a>
              </div>
            </div>
            
            <div className="footer-legal-links">
              <Link to="/privacy-policy">Privacy Policy</Link>
              <span className="footer-dot">•</span>
              <Link to="/terms">Terms of Service</Link>
              <span className="footer-dot">•</span>
              <Link to="/faq">Help Center</Link>
              <span className="footer-dot">•</span>
              <Link to="/contact">Support</Link>
            </div>
            <button onClick={scrollToTop} className="footer-top-btn" aria-label="Back to Top">
              <Icon name="arrowUp" size={14} />
              <span>Back to Top</span>
            </button>
          </div>

        </div>
      </div>

      <style>{`
        /* ═══════════ FOOTER ROOT ═══════════ */
        .site-footer {
          background-color: #050c18;
          color: #94a3b8;
          font-size: 0.875rem;
          line-height: 1.6;
          position: relative;
          border-top: 1px solid rgba(255, 255, 255, 0.07);
        }

        /* ═══════════ PRE-FOOTER BANNER ═══════════ */
        .footer-pre-banner {
          padding-top: 3.5rem;
          padding-bottom: 2rem;
        }
        .footer-cta-card {
          background: linear-gradient(135deg, rgba(16, 42, 77, 0.8) 0%, rgba(6, 28, 48, 0.95) 100%);
          border: 1px solid rgba(34, 197, 94, 0.25);
          border-radius: 16px;
          padding: 2.25rem 2.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 2rem;
          box-shadow: 0 12px 36px rgba(0, 0, 0, 0.35);
        }
        .footer-cta-text {
          max-width: 620px;
        }
        .footer-cta-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: rgba(34, 197, 94, 0.12);
          border: 1px solid rgba(34, 197, 94, 0.25);
          color: #4ade80;
          font-size: 0.75rem;
          font-weight: 700;
          padding: 0.25rem 0.65rem;
          border-radius: 9999px;
          margin-bottom: 0.75rem;
        }
        .footer-cta-title {
          color: #ffffff;
          font-size: 1.45rem;
          font-weight: 800;
          margin: 0 0 0.5rem 0;
          line-height: 1.25;
          letter-spacing: -0.01em;
        }
        .footer-cta-desc {
          color: #cbd5e1;
          font-size: 0.875rem;
          margin: 0;
          line-height: 1.5;
        }
        .footer-cta-actions {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          flex-shrink: 0;
        }
        .footer-btn-primary {
          background: linear-gradient(135deg, #15803d 0%, #166534 100%);
          color: #ffffff;
          font-weight: 700;
          font-size: 0.875rem;
          padding: 0.75rem 1.35rem;
          border-radius: 10px;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          text-decoration: none;
          box-shadow: 0 4px 16px rgba(21, 128, 61, 0.35);
          transition: all 0.2s ease;
          white-space: nowrap;
        }
        .footer-btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(21, 128, 61, 0.5);
          color: #ffffff;
        }
        .footer-btn-outline {
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.16);
          color: #ffffff;
          font-weight: 600;
          font-size: 0.875rem;
          padding: 0.75rem 1.2rem;
          border-radius: 10px;
          text-decoration: none;
          transition: all 0.2s ease;
          white-space: nowrap;
        }
        .footer-btn-outline:hover {
          background: rgba(255, 255, 255, 0.12);
          color: #ffffff;
        }

        /* ═══════════ MAIN CONTENT ═══════════ */
        .footer-main-content {
          padding-top: 2rem;
          padding-bottom: 2.5rem;
        }
        .footer-columns-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1.15fr 1fr;
          gap: 2.75rem;
          margin-bottom: 2.5rem;
        }

        /* Brand Column */
        .footer-brand-logo {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          text-decoration: none;
          margin-bottom: 1rem;
        }
        .footer-logo-img {
          height: 44px;
          width: auto;
          border-radius: 8px;
          background: #ffffff;
          padding: 2px;
        }
        .footer-brand-text {
          display: flex;
          flex-direction: column;
          line-height: 1.2;
        }
        .footer-brand-name {
          color: #ffffff;
          font-weight: 800;
          font-size: 0.875rem;
          letter-spacing: -0.01em;
        }
        .footer-brand-tagline {
          color: #34d399;
          font-size: 0.6875rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        .footer-company-mission {
          color: #94a3b8;
          font-size: 0.8125rem;
          line-height: 1.6;
          margin-bottom: 1.25rem;
          max-width: 360px;
        }
        .footer-contact-block {
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }
        .footer-contact-link {
          display: inline-flex;
          align-items: flex-start;
          gap: 0.6rem;
          color: #cbd5e1;
          font-size: 0.8125rem;
          text-decoration: none;
          transition: color 0.15s ease;
          line-height: 1.4;
        }
        .footer-contact-link:hover {
          color: #34d399;
        }
        .footer-icon-circle {
          width: 26px;
          height: 26px;
          border-radius: 6px;
          background: rgba(255, 255, 255, 0.06);
          color: #34d399;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 1px;
        }

        /* Official Socials in Footer */
        .footer-socials-wrapper {
          margin-top: 1.35rem;
          padding-top: 1.15rem;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .footer-socials-label {
          font-size: 0.6875rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #94a3b8;
          font-weight: 700;
        }
        .footer-social-icons {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-wrap: wrap;
        }
        .footer-social-btn {
          width: 34px;
          height: 34px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
          text-decoration: none;
        }
        .footer-social-btn:hover {
          background: rgba(255, 255, 255, 0.12);
          border-color: rgba(255, 255, 255, 0.3);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        }
        .footer-socials-handle-hint {
          font-size: 0.71875rem;
          color: #64748b;
          line-height: 1.35;
        }
        .footer-socials-handle-hint strong {
          color: #38bdf8;
        }

        /* Nav Columns */
        .footer-heading {
          color: #ffffff;
          font-size: 0.8125rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin: 0 0 1.15rem 0;
        }
        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }
        .footer-links li a {
          color: #94a3b8;
          text-decoration: none;
          font-size: 0.8125rem;
          transition: all 0.15s ease;
          display: inline-block;
        }
        .footer-links li a:hover {
          color: #ffffff;
          transform: translateX(2px);
        }
        .footer-link-accent {
          color: #38bdf8 !important;
          font-weight: 600;
        }

        /* Leadership mini card */
        .footer-leadership-badge {
          margin-top: 1.5rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 10px;
          padding: 0.75rem 0.85rem;
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
        }
        .footer-lead-title {
          font-size: 0.65rem;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          font-weight: 700;
        }
        .footer-lead-name {
          font-size: 0.8125rem;
          color: #f1f5f9;
        }
        .footer-lead-role {
          font-size: 0.7rem;
          color: #34d399;
          font-weight: 600;
        }

        /* Ethical Notice */
        .footer-ethical-notice {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 10px;
          padding: 0.85rem 1.15rem;
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          margin-bottom: 2rem;
        }
        .footer-notice-icon {
          flex-shrink: 0;
          margin-top: 0.15rem;
        }
        .footer-notice-text {
          font-size: 0.75rem;
          color: #64748b;
          margin: 0;
          line-height: 1.5;
        }
        .footer-notice-text strong {
          color: #94a3b8;
        }

        /* Bottom Bar */
        .footer-bottom-bar {
          border-top: 1px solid rgba(255, 255, 255, 0.07);
          padding-top: 1.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
          font-size: 0.78125rem;
        }
        .footer-copy-group {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }
        .footer-copy {
          color: #64748b;
        }
        .footer-powered-by {
          color: #64748b;
          font-size: 0.75rem;
        }
        .footer-powered-link {
          color: #22c55e;
          font-weight: 600;
          text-decoration: none;
          transition: color 0.15s ease;
        }
        .footer-powered-link:hover {
          color: #4ade80;
          text-decoration: underline;
        }
        .footer-legal-links {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }
        .footer-legal-links a {
          color: #64748b;
          text-decoration: none;
          transition: color 0.15s ease;
        }
        .footer-legal-links a:hover {
          color: #cbd5e1;
        }
        .footer-dot {
          color: #334155;
        }
        .footer-top-btn {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #cbd5e1;
          border-radius: 6px;
          padding: 0.35rem 0.65rem;
          font-size: 0.75rem;
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          cursor: pointer;
          transition: all 0.15s ease;
        }
        .footer-top-btn:hover {
          background: rgba(255, 255, 255, 0.12);
          color: #ffffff;
        }

        /* ═══════════ RESPONSIVE BREAKPOINTS ═══════════ */
        @media (max-width: 1024px) {
          .footer-cta-card {
            flex-direction: column;
            align-items: flex-start;
            padding: 1.75rem;
          }
          .footer-columns-grid {
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
          }
        }
        @media (max-width: 640px) {
          .footer-pre-banner {
            padding-top: 2rem;
            padding-bottom: 1.5rem;
          }
          .footer-cta-card {
            padding: 1.35rem;
            gap: 1.25rem;
          }
          .footer-cta-title {
            font-size: 1.2rem;
          }
          .footer-cta-actions {
            flex-direction: column;
            width: 100%;
          }
          .footer-btn-primary, .footer-btn-outline {
            width: 100%;
            justify-content: center;
          }
          .footer-columns-grid {
            grid-template-columns: 1fr;
            gap: 1.75rem;
          }
          .footer-ethical-notice {
            flex-direction: column;
            gap: 0.4rem;
          }
          .footer-bottom-bar {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.75rem;
          }
        }
      `}</style>
    </footer>
  );
}


