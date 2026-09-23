import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { usePlatform } from "../../context/PlatformContext";
import { PROFESSIONAL_FIELDS, COUNTRIES } from "../../data";
import { Icon } from "../../components/Icons";
import { saveEmployerToFirestore } from "../../firebase/dbService";
import { logAuditToFirestore } from "../../firebase/dbService";

export default function EmployerRegister() {
  const { setActiveRole, setEmployerUser } = usePlatform();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    companyName: "",
    email: "",
    phone: "",
    country: "United Kingdom",
    industry: "Healthcare & Medical",
    address: "",
    website: "",
    contactPerson: "",
    contactTitle: "",
    password: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const employerId = "emp-" + Math.floor(100000 + Math.random() * 900000);

      // Save employer data to Firestore 'employers' collection
      await saveEmployerToFirestore(employerId, {
        ...formData,
        registeredAt: new Date().toISOString(),
        role: "employer",
        status: "Active",
      });

      // Log the registration audit
      await logAuditToFirestore({
        action: "Employer Registration",
        admin: "Online Registration Portal",
        details: `Employer ${formData.companyName} (${formData.email}) registered and stored in Firestore.`,
      });

      const newEmployer = {
        id: employerId,
        companyName: formData.companyName,
        email: formData.email,
        phone: formData.phone,
        contactPerson: formData.contactPerson,
        country: formData.country,
        industry: formData.industry,
        website: formData.website,
        verified: true,
        postedJobs: [],
      };
      setEmployerUser(newEmployer);
      setActiveRole("employer");
      setSubmitted(true);

      setTimeout(() => {
        navigate("/employer/dashboard");
      }, 1200);
    } catch (err) {
      console.error("Employer registration error:", err);
      // Still proceed to dashboard even if Firestore fails
      setEmployerUser({
        companyName: formData.companyName,
        email: formData.email,
        phone: formData.phone,
        contactPerson: formData.contactPerson,
        country: formData.country,
        industry: formData.industry,
        website: formData.website,
        verified: true,
        postedJobs: [],
      });
      setActiveRole("employer");
      setSubmitted(true);
      setTimeout(() => {
        navigate("/employer/dashboard");
      }, 1200);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ backgroundColor: "var(--slate-100)", minHeight: "calc(100vh - 120px)", padding: "4rem 0" }}>
      <div className="container container-narrow">
        
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <span className="eyebrow"><Icon name="building" size={16} /> Employer Registration</span>
          <h1 style={{ fontSize: "2.25rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "0.5rem" }}>
            Register as a Sponsoring Employer
          </h1>
          <p style={{ fontSize: "0.95rem", color: "var(--slate-600)" }}>
            Access pre-screened, deployment-ready international talent with verified credentials.
          </p>
        </div>

        <div className="card" style={{ padding: "2.5rem" }}>
          {submitted ? (
            <div style={{ textAlign: "center", padding: "2rem" }}>
              <Icon name="checkCircle" size={44} color="var(--emerald-600)" style={{ margin: "0 auto 1rem auto" }} />
              <h3 style={{ fontSize: "1.35rem", fontWeight: 800 }}>Company Account Initialized</h3>
              <p style={{ color: "var(--slate-600)" }}>Redirecting to your Employer Dashboard...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Company / Trust Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    placeholder="e.g. St. Jude Healthcare Trust"
                    className="form-control"
                  />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Corporate Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="recruitment@company.com"
                    className="form-control"
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Country / Jurisdiction *</label>
                  <select
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="form-control form-select"
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c.name} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Primary Industry *</label>
                  <select
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    className="form-control form-select"
                  >
                    {PROFESSIONAL_FIELDS.map((f) => (
                      <option key={f.name} value={f.name}>{f.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Contact Person Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.contactPerson}
                    onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                    placeholder="e.g. Dr. Rachel Higgins"
                    className="form-control"
                  />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Designation / Title *</label>
                  <input
                    type="text"
                    required
                    value={formData.contactTitle}
                    onChange={(e) => setFormData({ ...formData, contactTitle: e.target.value })}
                    placeholder="e.g. Head of Talent Acquisition"
                    className="form-control"
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Corporate Phone *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+44 161 ..."
                    className="form-control"
                  />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Company Website</label>
                  <input
                    type="url"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    placeholder="https://company.com"
                    className="form-control"
                  />
                </div>
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Create Portal Password *</label>
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="Min. 8 characters"
                  className="form-control"
                />
              </div>

              <button type="submit" className="btn btn-gold w-full" style={{ marginTop: "0.5rem" }}>
                Complete Employer Registration & Open ATS Portal
              </button>
            </form>
          )}

          <div style={{ textAlign: "center", marginTop: "1.5rem", paddingTop: "1.25rem", borderTop: "1px solid var(--slate-100)", fontSize: "0.875rem" }}>
            <span style={{ color: "var(--slate-600)" }}>Already have an Employer account? </span>
            <Link to="/employer/login" style={{ color: "var(--gold-700)", fontWeight: 700 }}>
              Sign In Here
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
}
