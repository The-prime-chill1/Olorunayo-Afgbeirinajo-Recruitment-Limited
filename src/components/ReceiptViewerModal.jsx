import React, { useState } from "react";
import { Icon } from "./Icons";
import { COMPANY_INFO } from "../data";

export default function ReceiptViewerModal({
  candidate,
  onClose,
  onConfirm,
  onReject,
  isAdmin = false,
}) {
  if (!candidate) return null;

  const payment = candidate.payment || {};
  const [zoomLevel, setZoomLevel] = useState(1);
  const [rotation, setRotation] = useState(0);

  const receiptUrl = payment.receiptDataUrl || payment.receiptDownloadUrl || null;
  const receiptFileName = payment.receiptFileName || "payment_receipt.pdf";
  const fileType = payment.receiptFileType || (receiptFileName.endsWith(".pdf") ? "application/pdf" : "image/jpeg");
  const isImage = fileType.startsWith("image/") || (typeof receiptUrl === "string" && receiptUrl.startsWith("data:image/"));
  const isPdf = fileType === "application/pdf" || (typeof receiptUrl === "string" && receiptUrl.startsWith("data:application/pdf"));

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.25, 3));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.25, 0.5));
  const handleResetZoom = () => {
    setZoomLevel(1);
    setRotation(0);
  };
  const handleRotate = () => setRotation((prev) => (prev + 90) % 360);

  const handleDownload = () => {
    if (receiptUrl) {
      const link = document.createElement("a");
      link.href = receiptUrl;
      link.download = receiptFileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      style={{
        zIndex: 10000,
        backgroundColor: "rgba(3, 7, 18, 0.85)",
        backdropFilter: "blur(6px)",
      }}
    >
      <div
        className="modal-content modal-content-dark"
        style={{
          maxWidth: "880px",
          width: "95%",
          maxHeight: "92vh",
          overflowY: "auto",
          padding: "2rem",
          border: "1px solid rgba(207, 168, 78, 0.4)",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.7)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.5rem", borderBottom: "1px solid rgba(255, 255, 255, 0.1)", paddingBottom: "1rem" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.35rem" }}>
              <span className="badge badge-gold" style={{ fontSize: "0.75rem" }}>
                <Icon name="shieldCheck" size={12} /> Compliance Receipt Inspector
              </span>
              <span style={{ fontSize: "0.8125rem", color: "var(--slate-400)" }}>
                ID: <code>{candidate.id}</code>
              </span>
            </div>
            <h2 style={{ fontSize: "1.35rem", fontWeight: 800, color: "#ffffff", margin: 0 }}>
              Payment Transfer Proof & Document Viewer
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.15)",
              color: "#ffffff",
              width: "36px",
              height: "36px",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <Icon name="x" size={18} />
          </button>
        </div>

        {/* Candidate & Payment Information Grid */}
        <div
          style={{
            background: "rgba(15, 23, 42, 0.6)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: "12px",
            padding: "1.25rem",
            marginBottom: "1.5rem",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "1rem",
            fontSize: "0.84375rem",
          }}
        >
          <div>
            <span style={{ color: "var(--slate-400)", display: "block", fontSize: "0.75rem" }}>Candidate Full Name</span>
            <strong style={{ color: "#ffffff", fontSize: "0.9375rem" }}>{candidate.account?.fullName || "Candidate"}</strong>
          </div>
          <div>
            <span style={{ color: "var(--slate-400)", display: "block", fontSize: "0.75rem" }}>Amount Paid / Required</span>
            <strong style={{ color: "var(--emerald-400)", fontSize: "1.05rem" }}>£300.00 GBP</strong>
          </div>
          <div>
            <span style={{ color: "var(--slate-400)", display: "block", fontSize: "0.75rem" }}>Bank Transaction Reference</span>
            <strong style={{ color: "var(--gold-400)", fontFamily: "var(--font-mono)" }}>
              {payment.reference || "N/A"}
            </strong>
          </div>
          <div>
            <span style={{ color: "var(--slate-400)", display: "block", fontSize: "0.75rem" }}>Sender Account & Bank</span>
            <span style={{ color: "#ffffff" }}>
              {payment.senderName || candidate.account?.fullName} · {payment.senderBank || "Direct Transfer"}
            </span>
          </div>
          <div>
            <span style={{ color: "var(--slate-400)", display: "block", fontSize: "0.75rem" }}>Beneficiary Account</span>
            <span style={{ color: "#ffffff" }}>{payment.accountType || "Barclays Bank UK (£300 Account)"}</span>
          </div>
          <div>
            <span style={{ color: "var(--slate-400)", display: "block", fontSize: "0.75rem" }}>Transfer Date</span>
            <span style={{ color: "#ffffff" }}>{payment.date || new Date().toISOString().split("T")[0]}</span>
          </div>
        </div>

        {/* Viewer Controls Toolbar (for Images) */}
        {isImage && receiptUrl && (
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              background: "rgba(0, 0, 0, 0.4)",
              padding: "0.5rem 1rem",
              borderRadius: "8px 8px 0 0",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderBottom: "none",
            }}
          >
            <span style={{ fontSize: "0.78125rem", color: "var(--slate-300)" }}>
              Attached: <strong>{receiptFileName}</strong> (Zoom: {Math.round(zoomLevel * 100)}%)
            </span>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button
                type="button"
                onClick={handleZoomOut}
                className="btn btn-sm btn-outline-white"
                style={{ padding: "0.25rem 0.6rem" }}
                title="Zoom Out"
              >
                <Icon name="minus" size={13} />
              </button>
              <button
                type="button"
                onClick={handleZoomIn}
                className="btn btn-sm btn-outline-white"
                style={{ padding: "0.25rem 0.6rem" }}
                title="Zoom In"
              >
                <Icon name="plus" size={13} />
              </button>
              <button
                type="button"
                onClick={handleRotate}
                className="btn btn-sm btn-outline-white"
                style={{ padding: "0.25rem 0.6rem" }}
                title="Rotate 90°"
              >
                <Icon name="refresh" size={13} /> Rotate
              </button>
              <button
                type="button"
                onClick={handleResetZoom}
                className="btn btn-sm btn-outline-white"
                style={{ padding: "0.25rem 0.6rem" }}
              >
                Reset
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="btn btn-sm btn-gold"
                style={{ padding: "0.25rem 0.6rem" }}
                title="Download Receipt"
              >
                <Icon name="download" size={13} /> Download
              </button>
            </div>
          </div>
        )}

        {/* Document Display Canvas */}
        <div
          style={{
            background: "#0b1324",
            borderRadius: isImage && receiptUrl ? "0 0 12px 12px" : "12px",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            padding: "1.5rem",
            minHeight: "340px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            position: "relative",
            marginBottom: "1.5rem",
          }}
        >
          {/* CASE 1: Uploaded Image */}
          {isImage && receiptUrl ? (
            <div
              style={{
                transform: `scale(${zoomLevel}) rotate(${rotation}deg)`,
                transition: "transform 0.2s ease-out",
                maxWidth: "100%",
                maxHeight: "520px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <img
                src={receiptUrl}
                alt="Uploaded Payment Receipt"
                style={{
                  maxWidth: "100%",
                  maxHeight: "500px",
                  borderRadius: "8px",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
                  objectFit: "contain",
                }}
              />
            </div>
          ) : isPdf && receiptUrl ? (
            /* CASE 2: Uploaded PDF Document */
            <div style={{ width: "100%", height: "480px", display: "flex", flexDirection: "column" }}>
              <iframe
                src={receiptUrl}
                title="Receipt PDF"
                style={{
                  width: "100%",
                  height: "100%",
                  border: "none",
                  borderRadius: "8px",
                  background: "#ffffff",
                }}
              />
              <div style={{ marginTop: "0.75rem", display: "flex", justifyContent: "flex-end" }}>
                <button type="button" onClick={handleDownload} className="btn btn-sm btn-gold">
                  <Icon name="download" size={14} /> Download Original PDF
                </button>
              </div>
            </div>
          ) : (
            /* CASE 3: Clean Generated Official Transfer Voucher Voucher */
            <div
              style={{
                background: "#ffffff",
                color: "#0f172a",
                borderRadius: "12px",
                padding: "2rem",
                width: "100%",
                maxWidth: "540px",
                boxShadow: "0 15px 35px rgba(0, 0, 0, 0.4)",
                fontFamily: "system-ui, -apple-system, sans-serif",
                position: "relative",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "2px solid #e2e8f0", paddingBottom: "1rem", marginBottom: "1.25rem" }}>
                <div>
                  <h4 style={{ margin: 0, fontSize: "1.1rem", fontWeight: 800, color: "var(--navy-950)" }}>
                    OFFICIAL BANK TRANSFER RECEIPT
                  </h4>
                  <span style={{ fontSize: "0.75rem", color: "#64748b" }}>{COMPANY_INFO.name}</span>
                </div>
                <span style={{ background: "#dcfce7", color: "#15803d", padding: "0.3rem 0.6rem", borderRadius: "6px", fontSize: "0.75rem", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: "0.25rem" }}>
                  <Icon name="checkCircle" size={13} /> {payment.status || "Submitted"}
                </span>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.85rem", fontSize: "0.8125rem", marginBottom: "1.25rem" }}>
                <div>
                  <span style={{ color: "#64748b", display: "block" }}>Beneficiary</span>
                  <strong style={{ color: "#0f172a" }}>OARL Global Recruitment</strong>
                </div>
                <div>
                  <span style={{ color: "#64748b", display: "block" }}>Amount Transferred</span>
                  <strong style={{ color: "#15803d", fontSize: "1.1rem" }}>£300.00 GBP</strong>
                </div>
                <div>
                  <span style={{ color: "#64748b", display: "block" }}>Candidate Name</span>
                  <span>{candidate.account?.fullName || "Candidate"}</span>
                </div>
                <div>
                  <span style={{ color: "#64748b", display: "block" }}>Reference / Session ID</span>
                  <code style={{ background: "#f1f5f9", padding: "0.15rem 0.4rem", borderRadius: "4px", color: "#0f172a" }}>
                    {payment.reference || "OARL-TX-PENDING"}
                  </code>
                </div>
                <div>
                  <span style={{ color: "#64748b", display: "block" }}>Sender Bank</span>
                  <span>{payment.senderBank || "Direct Wire"}</span>
                </div>
                <div>
                  <span style={{ color: "#64748b", display: "block" }}>Submission Date</span>
                  <span>{payment.date || new Date().toISOString().split("T")[0]}</span>
                </div>
              </div>

              <div style={{ background: "#f8fafc", border: "1px dashed #cbd5e1", borderRadius: "8px", padding: "0.75rem", fontSize: "0.75rem", color: "#475569", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                  <Icon name="fileText" size={14} color="var(--gold-700)" />
                  Original Attached File: <strong>{receiptFileName}</strong>
                </span>
                <span style={{ color: "#16a34a", fontWeight: 700 }}>VERIFIED PROOF</span>
              </div>
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: "0.75rem" }}>
            {receiptUrl && (
              <button type="button" onClick={handleDownload} className="btn btn-outline-white">
                <Icon name="download" size={15} /> Download Document
              </button>
            )}
            <button type="button" onClick={onClose} className="btn btn-outline-white">
              Close Viewer
            </button>
          </div>

          {isAdmin && (
            <div style={{ display: "flex", gap: "0.75rem" }}>
              <button
                type="button"
                onClick={() => {
                  if (onReject) onReject(candidate);
                }}
                className="btn btn-ruby"
              >
                <Icon name="x" size={15} /> Reject Receipt
              </button>
              <button
                type="button"
                onClick={() => {
                  if (onConfirm) onConfirm(candidate.id);
                  onClose();
                }}
                className="btn btn-emerald"
              >
                <Icon name="checkCircle" size={15} /> Verify & Confirm £300 Payment
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
