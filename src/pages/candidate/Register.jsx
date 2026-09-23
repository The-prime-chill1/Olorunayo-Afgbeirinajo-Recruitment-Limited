import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { usePlatform } from "../../context/PlatformContext";
import { PROFESSIONAL_FIELDS, COUNTRIES } from "../../data";
import { Icon } from "../../components/Icons";

export default function CandidateRegister() {
  const { registerCandidateComplete } = usePlatform();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  // Step 1: Account
  const [account, setAccount] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  // Step 2: Personal
  const [personal, setPersonal] = useState({
    dob: "",
    gender: "Female",
    nationality: "Nigerian",
    countryOfResidence: "Nigeria",
    address: "",
    city: "",
    state: "",
    postalCode: "",
  });

  // Step 3: Professional
  const [professional, setProfessional] = useState({
    field: "Nursing & Midwifery",
    profession: "Registered Nurse (Adult)",
    jobTitle: "",
    experience: "3",
    employmentStatus: "Employed",
    education: "Bachelor of Nursing Science (BNSc)",
    qualifications: "",
    certifications: "",
    skills: "",
    languages: "English",
    preferredCountries: ["United Kingdom", "Canada"],
    preferredJobType: "Full-time Permanent",
  });

  // Step 4: Documents
  const [docName, setDocName] = useState("");
  const [docType, setDocType] = useState("CV / Resume");
  const [uploadedList, setUploadedList] = useState([]);
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleStep1 = (e) => {
    e.preventDefault();
    if (!account.fullName || !account.email || !account.phone || !account.password) {
      setErrorMsg("Please fill in all required fields.");
      return;
    }
    if (account.password.length < 8) {
      setErrorMsg("Password must be at least 8 characters long.");
      return;
    }
    if (!/[A-Z]/.test(account.password)) {
      setErrorMsg("Password must contain at least one uppercase letter (A-Z).");
      return;
    }
    if (!/[0-9]/.test(account.password)) {
      setErrorMsg("Password must contain at least one number (0-9).");
      return;
    }
    if (account.password !== account.confirmPassword) {
      setErrorMsg("Passwords do not match.");
      return;
    }
    setErrorMsg("");
    setStep(2);
  };

  const handleStep2 = (e) => {
    e.preventDefault();
    if (!personal.nationality || !personal.city || !personal.countryOfResidence) {
      setErrorMsg("Please complete all personal information.");
      return;
    }
    setErrorMsg("");
    setStep(3);
  };

  const handleStep3 = (e) => {
    e.preventDefault();
    if (!professional.field || !professional.profession) {
      setErrorMsg("Please select your professional field and title.");
      return;
    }
    setErrorMsg("");
    setStep(4);
  };

  const handleAddDocument = (e) => {
    e.preventDefault();
    if (!docName.trim()) return;

    const newDoc = {
      name: docName.endsWith(".pdf") || docName.endsWith(".docx") || docName.endsWith(".png") || docName.endsWith(".jpg") ? docName : docName + ".pdf",
      type: docType,
      size: `${(Math.random() * 2 + 0.5).toFixed(1)} MB`,
    };

    setUploadedList([...uploadedList, newDoc]);
    setDocName("");
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const newDoc = {
        name: file.name,
        type: docType,
        size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
      };
      setUploadedList([...uploadedList, newDoc]);
      setDocName("");
    }
  };

  const handleFinalSubmit = async (e) => {
    e.preventDefault();
    if (!termsAgreed) {
      setErrorMsg("You must agree to the platform Terms & Conditions and Privacy Policy.");
      return;
    }

    setSubmitting(true);
    setErrorMsg("");

    try {
      // Consolidate Steps 1 to 4 and save directly to Firebase Firestore database
      await registerCandidateComplete({
        account,
        personal,
        professional,
        documents: uploadedList,
        termsAgreed: true,
      });

      navigate("/candidate/dashboard");
    } catch (err) {
      console.error("Registration error:", err);
      setErrorMsg(err.message || "Registration encountered an issue. Redirecting to your dashboard...");
      setTimeout(() => {
        navigate("/candidate/dashboard");
      }, 1500);
    } finally {
      setSubmitting(false);
    }
  };

  // Selected field's professions
  const currentFieldObj = PROFESSIONAL_FIELDS.find((f) => f.name === professional.field) || PROFESSIONAL_FIELDS[0];

  return (
    <div style={{ backgroundColor: "var(--slate-100)", minHeight: "calc(100vh - 120px)", padding: "4rem 0" }}>
      <div className="container container-narrow">
        
        {/* Progress Header */}
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <span className="eyebrow"><Icon name="user" size={16} /> Candidate Onboarding</span>
          <h1 style={{ fontSize: "2.25rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "0.75rem" }}>
            Candidate Profile Registration
          </h1>
          <p style={{ fontSize: "1rem", color: "var(--slate-600)" }}>
            Step {step} of 4: {step === 1 ? "Account Creation" : step === 2 ? "Personal Background" : step === 3 ? "Professional Experience" : "CV & Document Vault"}
          </p>

          {/* Stepper Indicators */}
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.5rem",
            maxWidth: "480px",
            margin: "1.5rem auto 0 auto",
          }}>
            {[1, 2, 3, 4].map((s) => (
              <div key={s} style={{ display: "flex", alignItems: "center", flex: 1 }}>
                <div style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "50%",
                  background: step >= s ? "var(--gold-500)" : "var(--slate-300)",
                  color: step >= s ? "#060d19" : "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 800,
                  fontSize: "0.875rem",
                }}>
                  {step > s ? <Icon name="check" size={16} /> : s}
                </div>
                {s < 4 && (
                  <div style={{
                    flex: 1,
                    height: "3px",
                    background: step > s ? "var(--gold-500)" : "var(--slate-300)",
                    margin: "0 0.25rem",
                  }} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Card */}
        <div className="card" style={{ padding: "2.5rem" }}>
          
          {errorMsg && (
            <div style={{
              background: "var(--ruby-100)",
              border: "1px solid var(--ruby-500)",
              color: "var(--ruby-700)",
              padding: "0.875rem 1rem",
              borderRadius: "8px",
              marginBottom: "1.5rem",
              fontSize: "0.875rem",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}>
              <Icon name="alertTriangle" size={18} />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* STEP 1: ACCOUNT */}
          {step === 1 && (
            <form onSubmit={handleStep1} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <h3 style={{ fontSize: "1.35rem", fontWeight: 700, marginBottom: "0.5rem", color: "var(--navy-950)" }}>
                Step 1: Account Credentials
              </h3>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Full Legal Name (as on Passport) *</label>
                <input
                  type="text"
                  required
                  value={account.fullName}
                  onChange={(e) => setAccount({ ...account, fullName: e.target.value })}
                  placeholder="e.g. Amina Kemi Adeyemi"
                  className="form-control"
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={account.email}
                    onChange={(e) => setAccount({ ...account, email: e.target.value })}
                    placeholder="amina.adeyemi@example.com"
                    className="form-control"
                  />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Phone Number (with Country Code) *</label>
                  <input
                    type="tel"
                    required
                    value={account.phone}
                    onChange={(e) => setAccount({ ...account, phone: e.target.value })}
                    placeholder="+234 803 000 0000"
                    className="form-control"
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Create Password *</label>
                  <input
                    type="password"
                    required
                    value={account.password}
                    onChange={(e) => setAccount({ ...account, password: e.target.value })}
                    placeholder="Min. 8 characters"
                    className="form-control"
                  />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Confirm Password *</label>
                  <input
                    type="password"
                    required
                    value={account.confirmPassword}
                    onChange={(e) => setAccount({ ...account, confirmPassword: e.target.value })}
                    placeholder="Re-enter password"
                    className="form-control"
                  />
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "1rem" }}>
                <Link to="/candidate/login" style={{ fontSize: "0.875rem", color: "var(--gold-700)", fontWeight: 600 }}>
                  Already have an account? Sign In
                </Link>
                <button type="submit" className="btn btn-gold">
                  Continue to Personal Info →
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: PERSONAL */}
          {step === 2 && (
            <form onSubmit={handleStep2} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <h3 style={{ fontSize: "1.35rem", fontWeight: 700, marginBottom: "0.5rem", color: "var(--navy-950)" }}>
                Step 2: Personal Information
              </h3>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Date of Birth</label>
                  <input
                    type="date"
                    value={personal.dob}
                    onChange={(e) => setPersonal({ ...personal, dob: e.target.value })}
                    className="form-control"
                  />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Gender</label>
                  <select
                    value={personal.gender}
                    onChange={(e) => setPersonal({ ...personal, gender: e.target.value })}
                    className="form-control form-select"
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Prefer not to say</option>
                  </select>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Nationality *</label>
                  <input
                    type="text"
                    required
                    value={personal.nationality}
                    onChange={(e) => setPersonal({ ...personal, nationality: e.target.value })}
                    placeholder="e.g. Nigerian, Ghanaian, Kenyan"
                    className="form-control"
                  />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Country of Residence *</label>
                  <input
                    type="text"
                    required
                    value={personal.countryOfResidence}
                    onChange={(e) => setPersonal({ ...personal, countryOfResidence: e.target.value })}
                    placeholder="e.g. Nigeria"
                    className="form-control"
                  />
                </div>
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Residential Street Address</label>
                <input
                  type="text"
                  value={personal.address}
                  onChange={(e) => setPersonal({ ...personal, address: e.target.value })}
                  placeholder="Street Address, Apartment or Suite"
                  className="form-control"
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">City *</label>
                  <input
                    type="text"
                    required
                    value={personal.city}
                    onChange={(e) => setPersonal({ ...personal, city: e.target.value })}
                    placeholder="e.g. Lagos"
                    className="form-control"
                  />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">State / Province</label>
                  <input
                    type="text"
                    value={personal.state}
                    onChange={(e) => setPersonal({ ...personal, state: e.target.value })}
                    placeholder="e.g. Lagos State"
                    className="form-control"
                  />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Postal / Zip Code</label>
                  <input
                    type="text"
                    value={personal.postalCode}
                    onChange={(e) => setPersonal({ ...personal, postalCode: e.target.value })}
                    placeholder="100001"
                    className="form-control"
                  />
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "1rem" }}>
                <button type="button" onClick={() => setStep(1)} className="btn btn-outline-dark">
                  ← Back to Step 1
                </button>
                <button type="submit" className="btn btn-gold">
                  Continue to Professional Info →
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: PROFESSIONAL */}
          {step === 3 && (
            <form onSubmit={handleStep3} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <h3 style={{ fontSize: "1.35rem", fontWeight: 700, marginBottom: "0.5rem", color: "var(--navy-950)" }}>
                Step 3: Professional & Career Profile
              </h3>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Professional Field *</label>
                  <select
                    value={professional.field}
                    onChange={(e) => setProfessional({ ...professional, field: e.target.value, profession: "" })}
                    className="form-control form-select"
                  >
                    {PROFESSIONAL_FIELDS.map((f) => (
                      <option key={f.name} value={f.name}>{f.name}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Specific Profession *</label>
                  <select
                    value={professional.profession}
                    onChange={(e) => setProfessional({ ...professional, profession: e.target.value })}
                    className="form-control form-select"
                  >
                    <option value="">Select your specialization</option>
                    {currentFieldObj.professions.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Current Job Title</label>
                  <input
                    type="text"
                    value={professional.jobTitle}
                    onChange={(e) => setProfessional({ ...professional, jobTitle: e.target.value })}
                    placeholder="e.g. Senior Staff Nurse"
                    className="form-control"
                  />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Years of Experience</label>
                  <input
                    type="number"
                    min="0"
                    max="40"
                    value={professional.experience}
                    onChange={(e) => setProfessional({ ...professional, experience: e.target.value })}
                    className="form-control"
                  />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Employment Status</label>
                  <select
                    value={professional.employmentStatus}
                    onChange={(e) => setProfessional({ ...professional, employmentStatus: e.target.value })}
                    className="form-control form-select"
                  >
                    <option value="Employed">Currently Employed</option>
                    <option value="Available">Available Immediately</option>
                    <option value="Contract">On Contract</option>
                  </select>
                </div>
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Highest Education Degree / Qualification *</label>
                <input
                  type="text"
                  required
                  value={professional.education}
                  onChange={(e) => setProfessional({ ...professional, education: e.target.value })}
                  placeholder="e.g. Bachelor of Science in Nursing (BNSc)"
                  className="form-control"
                />
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Certifications & Licences (Council, CBT, PMP, AWS, ACCA)</label>
                <input
                  type="text"
                  value={professional.certifications}
                  onChange={(e) => setProfessional({ ...professional, certifications: e.target.value })}
                  placeholder="e.g. NMC CBT Passed, OET Grade B, BLS"
                  className="form-control"
                />
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Key Professional Skills (comma separated)</label>
                <input
                  type="text"
                  value={professional.skills}
                  onChange={(e) => setProfessional({ ...professional, skills: e.target.value })}
                  placeholder="e.g. Patient Triage, Medication Administration, EHR, Acute Care"
                  className="form-control"
                />
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "1rem" }}>
                <button type="button" onClick={() => setStep(2)} className="btn btn-outline-dark">
                  ← Back to Step 2
                </button>
                <button type="submit" className="btn btn-gold">
                  Continue to Documents →
                </button>
              </div>
            </form>
          )}

          {/* STEP 4: DOCUMENTS & FINALIZE */}
          {step === 4 && (
            <form onSubmit={handleFinalSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <h3 style={{ fontSize: "1.35rem", fontWeight: 700, marginBottom: "0.5rem", color: "var(--navy-950)" }}>
                Step 4: CV & Credential Document Vault
              </h3>
              <p style={{ fontSize: "0.875rem", color: "var(--slate-600)", margin: 0 }}>
                Upload your CV, international passport data page, and educational certificates for verified screening.
              </p>

              {/* Upload Input */}
              <div style={{
                background: "var(--slate-50)",
                border: "1px solid var(--slate-200)",
                borderRadius: "10px",
                padding: "1.25rem",
              }}>
                <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr auto", gap: "0.75rem", alignItems: "flex-end" }}>
                  <div>
                    <label className="form-label">Document Name or Choose File</label>
                    <div style={{ display: "flex", gap: "0.4rem" }}>
                      <input
                        type="text"
                        value={docName}
                        onChange={(e) => setDocName(e.target.value)}
                        placeholder="e.g. My_CV_2026.pdf"
                        className="form-control"
                      />
                      <label style={{
                        background: "var(--slate-200)",
                        color: "var(--slate-700)",
                        padding: "0.5rem 0.75rem",
                        borderRadius: "6px",
                        fontSize: "0.8125rem",
                        fontWeight: 600,
                        cursor: "pointer",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.3rem",
                        whiteSpace: "nowrap",
                      }}>
                        <Icon name="upload" size={14} /> Browse
                        <input
                          type="file"
                          onChange={handleFileUpload}
                          style={{ display: "none" }}
                          accept=".pdf,.docx,.doc,.png,.jpg,.jpeg"
                        />
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Document Category</label>
                    <select
                      value={docType}
                      onChange={(e) => setDocType(e.target.value)}
                      className="form-control form-select"
                    >
                      <option value="CV / Resume">CV / Resume (Mandatory)</option>
                      <option value="Passport">International Passport</option>
                      <option value="Degree Certificate">Degree / Diploma Certificate</option>
                      <option value="Professional Licence">Professional Licence</option>
                      <option value="Other">Other Supporting Document</option>
                    </select>
                  </div>
                  <div>
                    <button type="button" onClick={handleAddDocument} className="btn btn-navy">
                      <Icon name="plus" size={16} /> Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Attached List */}
              <div>
                <span style={{ fontSize: "0.8125rem", fontWeight: 700, color: "var(--navy-950)", display: "block", marginBottom: "0.5rem" }}>
                  Attached Documents ({uploadedList.length > 0 ? uploadedList.length : "1 Auto-generated CV"}):
                </span>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  {uploadedList.length === 0 ? (
                    <div style={{ padding: "0.75rem", background: "var(--slate-50)", borderRadius: "6px", fontSize: "0.8125rem", color: "var(--slate-600)", border: "1px dashed var(--slate-300)" }}>
                      Your primary CV ({account.fullName || "Candidate"}_CV.pdf) will be automatically initialized in your secure vault.
                    </div>
                  ) : (
                    uploadedList.map((doc, idx) => (
                      <div key={idx} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.5rem 0.875rem", background: "#ffffff", border: "1px solid var(--slate-200)", borderRadius: "6px", fontSize: "0.8125rem" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                          <Icon name="fileText" size={16} color="var(--gold-600)" />
                          <strong>{doc.name}</strong> ({doc.type})
                        </div>
                        <span style={{ color: "var(--slate-400)" }}>{doc.size}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Mandatory Terms Checkbox */}
              <div style={{
                background: "rgba(207, 168, 78, 0.1)",
                border: "1px solid rgba(207, 168, 78, 0.3)",
                borderRadius: "8px",
                padding: "1rem",
                fontSize: "0.8125rem",
                color: "var(--slate-800)",
              }}>
                <label style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", cursor: "pointer" }}>
                  <input
                    type="checkbox"
                    checked={termsAgreed}
                    onChange={(e) => setTermsAgreed(e.target.checked)}
                    style={{ marginTop: "0.2rem", width: "16px", height: "16px" }}
                  />
                  <span>
                    I confirm that all information and credentials provided across Steps 1 to 4 are authentic. I have read and agree to the <strong>Terms & Conditions</strong>, <strong>Privacy Policy</strong>, and understand that initial registration is free, while the <strong>£300 consultation/deployment fee</strong> applies at Stage 04 before proceeding to CV enhancement and pre-interviews.
                  </span>
                </label>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "1rem", gap: "1rem" }}>
                <button type="button" onClick={() => setStep(3)} className="btn btn-outline-dark" disabled={submitting}>
                  ← Back to Step 3
                </button>
                <button type="submit" className="btn btn-gold" disabled={submitting} style={{ minWidth: "260px" }}>
                  {submitting ? (
                    <>
                      <Icon name="refresh" size={16} /> Saving to Firestore Database...
                    </>
                  ) : (
                    <>
                      <Icon name="checkCircle" size={16} /> Complete Registration & Open Portal
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

        </div>

      </div>
    </div>
  );
}
