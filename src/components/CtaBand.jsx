import { Link } from "react-router-dom";

export default function CtaBand() {
  return (
    <section className="section-tight" style={{ background: "var(--forest-900)", color: "var(--ivory-50)" }}>
      <div className="container" style={{ textAlign: "center" }}>
        <h2 style={{ color: "var(--ivory-50)", fontSize: "clamp(26px,3.4vw,38px)" }}>
          Ready to Take the Next Step in Your Career?
        </h2>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", marginTop: 32, flexWrap: "wrap" }}>
          <Link to="/candidate/register" className="btn btn-gold">Register as a Candidate</Link>
          <Link to="/contact" className="btn btn-outline-light">Contact Our Team</Link>
        </div>
      </div>
    </section>
  );
}
