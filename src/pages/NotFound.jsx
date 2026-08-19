import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="section" style={{ paddingTop: 200, textAlign: "center" }}>
      <div className="container">
        <span className="eyebrow" style={{ justifyContent: "center" }}>404</span>
        <h1 style={{ marginTop: 16 }}>Page Not Found</h1>
        <p style={{ marginTop: 12 }}>The page you're looking for doesn't exist.</p>
        <Link to="/" className="btn btn-gold" style={{ marginTop: 28, display: "inline-flex" }}>Back to Home</Link>
      </div>
    </div>
  );
}
