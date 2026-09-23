import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { usePlatform } from "../../context/PlatformContext";
import { COMPANY_INFO } from "../../data";
import { Icon } from "../../components/Icons";
import ReceiptViewerModal from "../../components/ReceiptViewerModal";

export default function Payment() {
  const { currentCandidate, submitBankTransferReceipt } = usePlatform();
  const navigate = useNavigate();

  const [senderName, setSenderName] = useState(currentCandidate?.account?.fullName || "");
  const [senderBank, setSenderBank] = useState("");
  const [accountType, setAccountType] = useState("UK GBP Account (Barclays Bank UK)");
  const [transactionRef, setTransactionRef] = useState("");
  const [transferDate, setTransferDate] = useState(new Date().toISOString().split("T")[0]);
  const [receiptFileName, setReceiptFileName] = useState("");
  const [receiptDataUrl, setReceiptDataUrl] = useState(null); // base64 preview
  const [receiptFileType, setReceiptFileType] = useState(""); // mime type
  const [notes, setNotes] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [copiedField, setCopiedField] = useState(null);
  const [previewOpen, setPreviewOpen] = useState(false);

  const paymentStatus = currentCandidate?.payment?.status;
  const isPaid = paymentStatus === "Successful";
  const isPending = paymentStatus === "Pending Verification";
  const isRejected = paymentStatus === "Rejected";

  const handleCopy = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setReceiptFileName(file.name);
    setReceiptFileType(file.type);
    const reader = new FileReader();
    reader.onload = (ev) => {
      setReceiptDataUrl(ev.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmitReceipt = (e) => {
    e.preventDefault();
    if (!acceptedTerms) {
      setErrorMsg("You must accept the consultation fee payment policy and Terms & Conditions.");
      return;
    }
    if (!receiptFileName && !transactionRef) {
      setErrorMsg("Please provide a transaction reference or upload a payment receipt screenshot/PDF.");
      return;
    }

    setErrorMsg("");
    setIsSubmitting(true);

    setTimeout(() => {
      submitBankTransferReceipt({
        senderName,
        senderBank,
        accountType,
        reference: transactionRef || "TX-" + Date.now(),
        date: transferDate,
        receiptFileName: receiptFileName || "bank_transfer_receipt.pdf",
        receiptDataUrl: receiptDataUrl || null,
        receiptFileType: receiptFileType || "application/pdf",
        notes,
      });
      setIsSubmitting(false);
    }, 1200);
  };

  return (
    <div style={{ backgroundColor: "var(--slate-100)", minHeight: "calc(100vh - 120px)", padding: "4rem 0" }}>
      <div className="container container-narrow">
        
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <span className="eyebrow"><Icon name="shieldCheck" size={16} /> Stage 04 · Advisory & Payment Inquiries</span>
          <h1 style={{ fontSize: "2.25rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "0.5rem" }}>
            Admissions, Advisory &amp; Payment Inquiries
          </h1>
          <p style={{ fontSize: "1rem", color: "var(--slate-600)", maxWidth: "680px", margin: "0 auto" }}>
            Candidate: <strong>{currentCandidate?.account?.fullName || "Candidate"}</strong> · <strong>Job Placement is 100% Free</strong>. Contact our admissions team directly for specialized advisory or verified payment instructions.
          </p>
        </div>

        {/* State 1: Already Verified & Confirmed by Admin */}
        {isPaid ? (
          <div className="card" style={{ padding: "2.5rem", borderTop: "4px solid var(--emerald-600)" }}>
            <div style={{ textAlign: "center", marginBottom: "2rem" }}>
              <div style={{
                width: "56px",
                height: "56px",
                borderRadius: "50%",
                background: "var(--emerald-50)",
                color: "var(--emerald-600)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 1rem auto",
              }}>
                <Icon name="checkCircle" size={32} />
              </div>
              <h2 style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "0.5rem" }}>
                Payment Confirmed by Administrator
              </h2>
              <span className="badge badge-emerald" style={{ fontSize: "0.875rem", padding: "0.4rem 0.875rem" }}>
                Status: Verified &amp; Approved · Unlocked Stage 05
              </span>
            </div>

            {/* Receipt Summary */}
            <div style={{
              background: "var(--slate-50)",
              border: "1px solid var(--slate-200)",
              borderRadius: "12px",
              padding: "1.5rem",
              marginBottom: "2rem",
            }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", fontSize: "0.875rem" }}>
                <div>
                  <span style={{ color: "var(--slate-500)", display: "block" }}>Transaction Reference:</span>
                  <strong>{currentCandidate?.payment?.reference || "OARL-TX-882910-GB"}</strong>
                </div>
                <div>
                  <span style={{ color: "var(--slate-500)", display: "block" }}>Amount Confirmed:</span>
                  <strong style={{ color: "var(--emerald-800)", fontSize: "1rem" }}>£300.00 GBP</strong>
                </div>
                <div>
                  <span style={{ color: "var(--slate-500)", display: "block" }}>Payment Method:</span>
                  <span>Direct Bank Transfer</span>
                </div>
                <div>
                  <span style={{ color: "var(--slate-500)", display: "block" }}>Confirmed By:</span>
                  <span>{currentCandidate?.payment?.confirmedBy || "Pastor Olorunayo Oke (CEO / Admin)"}</span>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <button
                type="button"
                onClick={() => setPreviewOpen(true)}
                className="btn btn-outline-navy"
                style={{ flex: 1 }}
              >
                <Icon name="fileText" size={16} /> View Verified Receipt Document
              </button>
              <Link to="/candidate/dashboard" className="btn btn-gold" style={{ flex: 1.5, textAlign: "center" }}>
                Proceed to Candidate Dashboard → Stage 05 (CV Enhancement)
              </Link>
            </div>
          </div>
        ) : isPending ? (
          /* State 2: Receipt Submitted & Awaiting Admin Confirmation */
          <div className="card" style={{ padding: "2.5rem", borderTop: "4px solid var(--gold-500)" }}>
            <div style={{ textAlign: "center", marginBottom: "2rem" }}>
              <div style={{
                width: "56px",
                height: "56px",
                borderRadius: "50%",
                background: "var(--gold-100)",
                color: "var(--gold-800)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 1rem auto",
              }}>
                <Icon name="clock" size={32} />
              </div>
              <h2 style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "0.5rem" }}>
                Transfer Receipt Under Review
              </h2>
              <span className="badge badge-gold" style={{ fontSize: "0.875rem", padding: "0.4rem 0.875rem" }}>
                Status: Pending Admin Verification
              </span>
              <p style={{ color: "var(--slate-600)", marginTop: "1rem", maxWidth: "600px", margin: "1rem auto 0 auto", lineHeight: 1.6 }}>
                Your payment reference and proof have been received by the <strong>Admin Finance Desk</strong>. Once verified by management, your profile will advance to <strong>Stage 05 (International CV Enhancement)</strong>.
              </p>
            </div>

            {/* Submitted Receipt Summary Box */}
            <div style={{
              background: "var(--slate-50)",
              border: "1px solid var(--slate-200)",
              borderRadius: "12px",
              padding: "1.5rem",
              marginBottom: "2rem",
            }}>
              <h4 style={{ fontSize: "0.9375rem", fontWeight: 700, color: "var(--navy-950)", marginBottom: "1rem" }}>
                Submitted Transfer Details:
              </h4>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", fontSize: "0.875rem" }}>
                <div>
                  <span style={{ color: "var(--slate-500)", display: "block" }}>Transaction Reference / ID:</span>
                  <strong>{currentCandidate?.payment?.reference}</strong>
                </div>
                <div>
                  <span style={{ color: "var(--slate-500)", display: "block" }}>Amount:</span>
                  <strong>£300.00 GBP (Consultation &amp; CV Restructuring)</strong>
                </div>
                <div>
                  <span style={{ color: "var(--slate-500)", display: "block" }}>Sender Name:</span>
                  <span>{currentCandidate?.payment?.senderName}</span>
                </div>
                <div>
                  <span style={{ color: "var(--slate-500)", display: "block" }}>Receipt File:</span>
                  <span style={{ color: "var(--gold-700)", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: "0.35rem" }}><Icon name="fileText" size={14} /> {currentCandidate?.payment?.receiptFileName}</span>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
              <button
                type="button"
                onClick={() => setPreviewOpen(true)}
                className="btn btn-gold"
                style={{ flex: 1 }}
              >
                <Icon name="fileText" size={16} /> View / Inspect Uploaded Receipt
              </button>
              <Link to="/candidate/dashboard" className="btn btn-navy" style={{ flex: 1, textAlign: "center" }}>
                Return to Candidate Dashboard
              </Link>
            </div>
          </div>
        ) : (
          /* State 3: Payment & Contact Desk */
          <div className="card" style={{ padding: "2.5rem" }}>

            {/* Rejection notice if previously rejected */}
            {isRejected && (
              <div style={{
                background: "var(--ruby-100)",
                border: "1px solid var(--ruby-500)",
                color: "var(--ruby-700)",
                padding: "1rem 1.25rem",
                borderRadius: "10px",
                marginBottom: "2rem",
                fontSize: "0.9rem",
              }}>
                <strong>Verification Note from Administrator:</strong> {currentCandidate?.payment?.rejectionReason || "Please verify bank reference and contact our office for assistance."}
              </div>
            )}
            
            {/* Legal Guarantee & Compliance Card */}
            <div style={{
              background: "rgba(16, 185, 129, 0.08)",
              border: "1px solid rgba(16, 185, 129, 0.3)",
              borderRadius: "12px",
              padding: "1.5rem",
              marginBottom: "2rem",
            }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "0.85rem" }}>
                <div style={{
                  width: "40px", height: "40px", borderRadius: "50%",
                  background: "rgba(16, 185, 129, 0.15)", color: "var(--emerald-700)",
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0
                }}>
                  <Icon name="shieldCheck" size={22} />
                </div>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap", marginBottom: "0.35rem" }}>
                    <h3 style={{ fontSize: "1.15rem", fontWeight: 800, color: "var(--navy-950)", margin: 0 }}>
                      100% Free Job Application &amp; Regulatory Compliance
                    </h3>
                    <span className="badge badge-emerald" style={{ fontSize: "0.75rem" }}>UK &amp; ILO Compliant</span>
                  </div>
                  <p style={{ fontSize: "0.875rem", color: "var(--slate-700)", lineHeight: 1.6, margin: "0.25rem 0 0.75rem 0" }}>
                    In accordance with the <strong>UK Employment Agencies Act 1973</strong> and international labor regulations, <strong>OARL does not charge work-seekers any fee for job-finding or placement services</strong>. Our staffing fees are paid strictly by reputable employers worldwide.
                  </p>
                  <p style={{ fontSize: "0.875rem", color: "var(--slate-700)", lineHeight: 1.6, margin: 0 }}>
                    You are never required to pay any fee to be submitted to an employer or interviewed. For candidates requesting <strong>optional bespoke services</strong> (such as professional UK NHS-standard CV restructuring, test preparation, or personalized career counseling), all payment arrangements and instructions are handled <strong>directly through our authorized admissions office</strong>.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact the Company Directly for Payment & Advisory Card */}
            <div style={{
              background: "linear-gradient(135deg, rgba(10, 22, 40, 0.03) 0%, rgba(207, 168, 78, 0.08) 100%)",
              border: "2px solid var(--gold-500)",
              borderRadius: "14px",
              padding: "1.75rem",
              marginBottom: "2.5rem",
              boxShadow: "0 6px 20px rgba(207, 168, 78, 0.12)",
            }}>
              <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
                <span className="badge badge-gold" style={{ marginBottom: "0.5rem", display: "inline-block" }}>
                  Direct Management Assistance
                </span>
                <h3 style={{ fontSize: "1.35rem", fontWeight: 800, color: "var(--navy-950)", margin: "0.25rem 0 0.5rem 0" }}>
                  Contact OARL Admissions &amp; Finance Directly
                </h3>
                <p style={{ color: "var(--slate-600)", fontSize: "0.9rem", maxWidth: "560px", margin: "0 auto" }}>
                  Speak directly with Pastor Olorunayo Oke or our senior recruitment advisors for approved payment instructions, tailored career guidance, and service invoicing.
                </p>
              </div>

              {/* Direct Channels Grid */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1rem", marginBottom: "1.5rem" }}>
                
                {/* WhatsApp Direct */}
                <a
                  href={COMPANY_INFO.whatsappDirect || "https://wa.me/447472196526"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-emerald"
                  style={{
                    display: "flex", alignItems: "center", justifyContent: "center", gap: "0.6rem",
                    padding: "0.9rem 1.25rem", textDecoration: "none", borderRadius: "10px", fontWeight: 700, fontSize: "0.9375rem"
                  }}
                >
                  <Icon name="messageSquare" size={18} />
                  Chat on WhatsApp (+44 7472 196526)
                </a>

                {/* UK Phone */}
                <a
                  href={`tel:${COMPANY_INFO.ukPhone || "+447472196526"}`}
                  className="btn btn-navy"
                  style={{
                    display: "flex", alignItems: "center", justifyContent: "center", gap: "0.6rem",
                    padding: "0.9rem 1.25rem", textDecoration: "none", borderRadius: "10px", fontWeight: 700, fontSize: "0.9375rem"
                  }}
                >
                  <Icon name="phone" size={18} />
                  Call London UK: {COMPANY_INFO.ukPhone || "+44 7472 196526"}
                </a>

                {/* Nigeria Phone */}
                <a
                  href={`tel:${COMPANY_INFO.nigeriaPhone || "+2349132168169"}`}
                  className="btn btn-outline-navy"
                  style={{
                    display: "flex", alignItems: "center", justifyContent: "center", gap: "0.6rem",
                    padding: "0.9rem 1.25rem", textDecoration: "none", borderRadius: "10px", fontWeight: 700, fontSize: "0.9375rem"
                  }}
                >
                  <Icon name="phone" size={18} />
                  Call Lagos: {COMPANY_INFO.nigeriaPhone || "+234 913 216 8169"}
                </a>

                {/* Email Desk */}
                <a
                  href={`mailto:${COMPANY_INFO.supportEmail}`}
                  className="btn btn-outline-dark"
                  style={{
                    display: "flex", alignItems: "center", justifyContent: "center", gap: "0.6rem",
                    padding: "0.9rem 1.25rem", textDecoration: "none", borderRadius: "10px", fontWeight: 700, fontSize: "0.9375rem"
                  }}
                >
                  <Icon name="mail" size={18} />
                  Email Admissions Desk
                </a>
              </div>

              {/* Free Continue Banner */}
              <div style={{
                background: "#ffffff",
                border: "1px dashed var(--slate-300)",
                borderRadius: "10px",
                padding: "1.25rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1rem",
                flexWrap: "wrap"
              }}>
                <div>
                  <strong style={{ color: "var(--navy-950)", fontSize: "0.9375rem", display: "block" }}>
                    Don't require optional advisory services right now?
                  </strong>
                  <span style={{ color: "var(--slate-500)", fontSize: "0.8125rem" }}>
                    You can return to your dashboard and track your profile matching at no charge.
                  </span>
                </div>
                <Link to="/candidate/dashboard" className="btn btn-gold" style={{ padding: "0.65rem 1.25rem", fontWeight: 700, whiteSpace: "nowrap" }}>
                  Continue Free to Dashboard →
                </Link>
              </div>
            </div>

            {/* Official Bank Account Details Card (For Reference When Instructed) */}
            <div style={{
              background: "#ffffff",
              border: "1px solid var(--slate-200)",
              borderRadius: "14px",
              padding: "1.75rem",
              marginBottom: "2.5rem",
            }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.25rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                  <Icon name="building" size={20} color="var(--navy-800)" />
                  <h3 style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--navy-950)", margin: 0 }}>
                    Official Bank Account References (For Approved Transfers)
                  </h3>
                </div>
                <span className="badge badge-emerald">Verified Corporate Accounts</span>
              </div>

              {/* UK GBP Account */}
              <div style={{
                background: "var(--slate-50)",
                border: "1px solid var(--slate-200)",
                borderRadius: "10px",
                padding: "1.25rem",
                marginBottom: "1rem",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
                  <strong style={{ color: "var(--green-800)", fontSize: "0.9375rem" }}>
                    <Icon name="globe" size={14} style={{ verticalAlign: "middle", marginRight: "0.35rem" }} />UK & International GBP Account (£300)
                  </strong>
                  <span style={{ fontSize: "0.75rem", background: "var(--green-100)", color: "var(--green-800)", padding: "0.2rem 0.5rem", borderRadius: "4px", fontWeight: 700 }}>
                    Recommended
                  </span>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", fontSize: "0.84375rem" }}>
                  <div>
                    <span style={{ color: "var(--slate-500)", display: "block" }}>Bank Name:</span>
                    <strong>{COMPANY_INFO.bankDetails?.ukAccount?.bankName || "Barclays Bank UK PLC"}</strong>
                  </div>
                  <div>
                    <span style={{ color: "var(--slate-500)", display: "block" }}>Account Name:</span>
                    <strong>{COMPANY_INFO.bankDetails?.ukAccount?.accountName || COMPANY_INFO.name}</strong>
                  </div>
                  <div>
                    <span style={{ color: "var(--slate-500)", display: "block" }}>Account Number:</span>
                    <strong style={{ fontFamily: "var(--font-mono)", fontSize: "0.95rem" }}>
                      {COMPANY_INFO.bankDetails?.ukAccount?.accountNumber || "83920194"}
                    </strong>
                    <button
                      type="button"
                      onClick={() => handleCopy(COMPANY_INFO.bankDetails?.ukAccount?.accountNumber || "83920194", "ukAcc")}
                      style={{ marginLeft: "0.5rem", border: "none", background: "none", color: "var(--green-700)", cursor: "pointer", fontSize: "0.75rem", fontWeight: 700 }}
                    >
                      {copiedField === "ukAcc" ? "Copied!" : "Copy"}
                    </button>
                  </div>
                  <div>
                    <span style={{ color: "var(--slate-500)", display: "block" }}>Sort Code:</span>
                    <strong style={{ fontFamily: "var(--font-mono)" }}>
                      {COMPANY_INFO.bankDetails?.ukAccount?.sortCode || "20-45-18"}
                    </strong>
                  </div>
                  <div style={{ gridColumn: "1 / -1" }}>
                    <span style={{ color: "var(--slate-500)", display: "block" }}>IBAN (International):</span>
                    <strong style={{ fontFamily: "var(--font-mono)", fontSize: "0.875rem" }}>
                      {COMPANY_INFO.bankDetails?.ukAccount?.iban || "GB29BARC20451883920194"}
                    </strong>
                    <button
                      type="button"
                      onClick={() => handleCopy(COMPANY_INFO.bankDetails?.ukAccount?.iban || "GB29BARC20451883920194", "iban")}
                      style={{ marginLeft: "0.5rem", border: "none", background: "none", color: "var(--green-700)", cursor: "pointer", fontSize: "0.75rem", fontWeight: 700 }}
                    >
                      {copiedField === "iban" ? "Copied!" : "Copy"}
                    </button>
                  </div>
                </div>
              </div>

              {/* Local Nigeria / Regional Transfer Option */}
              <div style={{
                background: "var(--slate-50)",
                border: "1px solid var(--slate-200)",
                borderRadius: "10px",
                padding: "1.25rem",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
                  <strong style={{ color: "var(--navy-900)", fontSize: "0.9375rem" }}>
                    <Icon name="mapPin" size={14} style={{ verticalAlign: "middle", marginRight: "0.35rem" }} />Local Commercial Bank Account (Naira Equivalent)
                  </strong>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", fontSize: "0.84375rem" }}>
                  <div>
                    <span style={{ color: "var(--slate-500)", display: "block" }}>Bank:</span>
                    <strong>{COMPANY_INFO.bankDetails?.localAccount?.bankName || "Zenith Bank / GTBank"}</strong>
                  </div>
                  <div>
                    <span style={{ color: "var(--slate-500)", display: "block" }}>Account Name:</span>
                    <strong>{COMPANY_INFO.bankDetails?.localAccount?.accountName || "Olorunayo Global Ventures Ltd"}</strong>
                  </div>
                  <div>
                    <span style={{ color: "var(--slate-500)", display: "block" }}>Account Number:</span>
                    <strong style={{ fontFamily: "var(--font-mono)", fontSize: "0.95rem" }}>
                      {COMPANY_INFO.bankDetails?.localAccount?.accountNumber || "1018492048"}
                    </strong>
                    <button
                      type="button"
                      onClick={() => handleCopy(COMPANY_INFO.bankDetails?.localAccount?.accountNumber || "1018492048", "ngnAcc")}
                      style={{ marginLeft: "0.5rem", border: "none", background: "none", color: "var(--green-700)", cursor: "pointer", fontSize: "0.75rem", fontWeight: 700 }}
                    >
                      {copiedField === "ngnAcc" ? "Copied!" : "Copy"}
                    </button>
                  </div>
                </div>
              </div>

                <div style={{ marginTop: "1rem", fontSize: "0.78125rem", color: "var(--slate-600)", background: "#fefce8", border: "1px solid #fef08a", padding: "0.6rem 0.85rem", borderRadius: "6px", display: "flex", gap: "0.5rem", alignItems: "flex-start" }}>
                  <Icon name="alertTriangle" size={13} color="#854d0e" style={{ flexShrink: 0, marginTop: "1px" }} />
                  <span><strong>Transfer Reference Note:</strong> Please include your Candidate Name (<strong>{currentCandidate?.account?.fullName || "Candidate"}</strong>) or Candidate ID in the transfer narrative.</span>
                </div>
            </div>

            {errorMsg && (
              <div style={{
                background: "var(--ruby-100)",
                border: "1px solid var(--ruby-500)",
                color: "var(--ruby-700)",
                padding: "0.75rem 1rem",
                borderRadius: "8px",
                marginBottom: "1.5rem",
                fontSize: "0.875rem",
              }}>
                {errorMsg}
              </div>
            )}

            {/* Step 2: Upload Receipt Form */}
            <form onSubmit={handleSubmitReceipt}>
              <h3 style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--navy-950)", marginBottom: "1.25rem" }}>
                Submit Bank Transfer Proof / Upload Receipt
              </h3>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Beneficiary Account Transferred To *</label>
                  <select
                    value={accountType}
                    onChange={(e) => setAccountType(e.target.value)}
                    className="form-control form-select"
                  >
                    <option value="UK GBP Account (Barclays Bank UK)">UK GBP Account (Barclays Bank UK) — £300</option>
                    <option value="Local NGN Account (Zenith / GTBank)">Local NGN Account (Zenith / GTBank)</option>
                  </select>
                </div>

                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Sender Account Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Name appearing on your bank account"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="form-control"
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Sender Bank Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Barclays, Monzo, Zenith Bank, GTB"
                    value={senderBank}
                    onChange={(e) => setSenderBank(e.target.value)}
                    className="form-control"
                  />
                </div>

                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Transaction Reference / Session ID *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 000013928192847291"
                    value={transactionRef}
                    onChange={(e) => setTransactionRef(e.target.value)}
                    className="form-control"
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1.25rem" }}>
                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Date of Transfer *</label>
                  <input
                    type="date"
                    required
                    value={transferDate}
                    onChange={(e) => setTransferDate(e.target.value)}
                    className="form-control"
                  />
                </div>

                <div className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">Amount Transferred *</label>
                  <input
                    type="text"
                    disabled
                    value="£300.00 GBP (or Verified Local Equivalent)"
                    className="form-control"
                    style={{ background: "#f1f5f9" }}
                  />
                </div>
              </div>

              {/* Receipt File Upload */}
              <div className="form-group" style={{ marginBottom: "1.5rem" }}>
                <label className="form-label">Upload Transfer Receipt / Screenshot Proof *</label>
                <div style={{
                  border: "2px dashed " + (receiptDataUrl ? "var(--emerald-500)" : "var(--slate-300)"),
                  borderRadius: "10px",
                  padding: "1.5rem",
                  textAlign: "center",
                  background: receiptDataUrl ? "rgba(16,185,129,0.04)" : "#f8fafc",
                  cursor: "pointer",
                  transition: "border-color 0.2s, background 0.2s",
                }}>
                  <input
                    type="file"
                    id="receiptFileInput"
                    accept=".pdf,.png,.jpg,.jpeg"
                    onChange={handleFileChange}
                    style={{ display: "none" }}
                  />
                  <label htmlFor="receiptFileInput" style={{ cursor: "pointer", display: "block" }}>
                    <Icon name={receiptDataUrl ? "checkCircle" : "fileText"} size={32} color={receiptDataUrl ? "var(--emerald-600)" : "var(--green-700)"} style={{ margin: "0 auto 0.5rem auto" }} />
                    <span style={{ fontSize: "0.9375rem", fontWeight: 700, color: receiptDataUrl ? "var(--emerald-800)" : "var(--navy-900)", display: "block" }}>
                      {receiptFileName ? `Selected: ${receiptFileName}` : "Click to select Receipt (PDF, PNG, JPG)"}
                    </span>
                    <span style={{ fontSize: "0.78125rem", color: "var(--slate-500)" }}>
                      Bank statement snippet, transfer confirmation, or mobile app debit receipt (Max 15MB)
                    </span>
                  </label>

                  {/* Inline preview thumbnail */}
                  {receiptDataUrl && (
                    <div style={{ marginTop: "1rem" }}>
                      {receiptFileType.startsWith("image/") ? (
                        <img
                          src={receiptDataUrl}
                          alt="Receipt preview"
                          style={{ maxHeight: "200px", maxWidth: "100%", borderRadius: "6px", border: "1px solid var(--emerald-300)", objectFit: "contain" }}
                        />
                      ) : (
                        <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8125rem", color: "var(--emerald-700)", fontWeight: 600, background: "var(--emerald-50)", border: "1px solid var(--emerald-300)", padding: "0.5rem 1rem", borderRadius: "6px" }}>
                          <Icon name="fileText" size={16} /> PDF document attached: {receiptFileName}
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() => setPreviewOpen(true)}
                        style={{ marginTop: "0.5rem", display: "block", margin: "0.5rem auto 0 auto", background: "none", border: "none", color: "var(--navy-700)", fontSize: "0.78125rem", fontWeight: 700, cursor: "pointer", textDecoration: "underline" }}
                      >
                        View full size
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Optional Notes */}
              <div className="form-group" style={{ marginBottom: "1.5rem" }}>
                <label className="form-label">Additional Payment Notes (Optional)</label>
                <textarea
                  rows="2"
                  placeholder="Any additional remarks regarding your transfer..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="form-control"
                />
              </div>

              {/* Mandatory Acceptance Checkbox */}
              <div style={{
                background: "var(--slate-50)",
                border: "1px solid var(--slate-300)",
                borderRadius: "8px",
                padding: "1.25rem",
                marginBottom: "2rem",
              }}>
                <label style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", cursor: "pointer", fontSize: "0.875rem" }}>
                  <input
                    type="checkbox"
                    required
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    style={{ marginTop: "0.2rem", width: "18px", height: "18px" }}
                  />
                  <span>
                    <strong>I have read and understood the consultation/deployment fee and payment policy and agree to the Terms & Conditions.</strong> I acknowledge that the £300 bank transfer is non-refundable and covers structured recruitment consultation, CV restructuring, and screening, without guaranteeing employment or visa issuance. I confirm this receipt corresponds to a legitimate bank transfer.
                  </span>
                </label>
              </div>

              {/* Submit Receipt Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-gold w-full"
                style={{ padding: "1rem", fontSize: "1.05rem" }}
              >
                {isSubmitting ? (
                  <>
                    <Icon name="refresh" size={20} className="spin" /> Submitting Receipt to Admin Finance Desk...
                  </>
                ) : (
                  <>
                    <Icon name="checkCircle" size={20} /> Submit Bank Transfer Receipt for Admin Verification
                  </>
                )}
              </button>
            </form>

          </div>
        )}

        {/* Receipt Fullscreen Viewer Modal */}
        {previewOpen && (
          <ReceiptViewerModal
            candidate={
              receiptDataUrl
                ? {
                    ...currentCandidate,
                    payment: {
                      ...(currentCandidate?.payment || {}),
                      reference: transactionRef || "DRAFT-PREVIEW",
                      senderName,
                      senderBank,
                      accountType,
                      receiptFileName,
                      receiptDataUrl,
                      receiptFileType,
                      date: transferDate,
                    },
                  }
                : currentCandidate
            }
            onClose={() => setPreviewOpen(false)}
            isAdmin={false}
          />
        )}

      </div>
    </div>
  );
}
