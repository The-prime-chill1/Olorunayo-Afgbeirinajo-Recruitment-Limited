import React, { useState, useEffect, useRef } from "react";
import { usePlatform } from "../context/PlatformContext";
import { COMPANY_INFO } from "../data";
import { Icon } from "./Icons";

export default function ChatDrawer({ isOpen, onClose }) {
  const { currentCandidate, sendCandidateMessage } = usePlatform();
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef(null);

  const messages = currentCandidate?.messages || [];

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    sendCandidateMessage(inputText);
    setInputText("");
  };

  return (
    <div style={{
      position: "fixed",
      bottom: "24px",
      right: "24px",
      width: "400px",
      maxWidth: "calc(100vw - 48px)",
      height: "540px",
      maxHeight: "calc(100vh - 100px)",
      borderRadius: "20px",
      boxShadow: "0 30px 70px rgba(0, 0, 0, 0.6), 0 0 40px rgba(207, 168, 78, 0.25), 0 0 0 1px rgba(207, 168, 78, 0.3)",
      display: "flex",
      flexDirection: "column",
      zIndex: 1100,
      overflow: "hidden",
      animation: "scaleUp 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
      background: "rgba(8, 18, 36, 0.95)",
      backdropFilter: "blur(28px) saturate(200%)",
      WebkitBackdropFilter: "blur(28px) saturate(200%)",
      border: "1px solid rgba(207, 168, 78, 0.3)",
    }}>
      {/* Chat Header */}
      <div style={{
        background: "linear-gradient(135deg, rgba(12, 26, 51, 0.98) 0%, rgba(22, 44, 77, 0.98) 100%)",
        backdropFilter: "blur(12px)",
        color: "#ffffff",
        padding: "1.15rem 1.35rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid rgba(207, 168, 78, 0.25)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.875rem" }}>
          <div style={{
            width: "40px",
            height: "40px",
            borderRadius: "12px",
            background: "linear-gradient(135deg, rgba(207, 168, 78, 0.95), rgba(181, 141, 52, 0.95))",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#040812",
            boxShadow: "0 0 15px rgba(207, 168, 78, 0.35)",
          }}>
            <Icon name="shieldCheck" size={22} />
          </div>
          <div>
            <h4 style={{ color: "#ffffff", fontSize: "0.9375rem", fontWeight: 700, margin: 0 }}>
              OARL Recruitment Desk
            </h4>
            <span style={{ fontSize: "0.75rem", color: "#34d399", display: "flex", alignItems: "center", gap: "0.3rem" }}>
              <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#10b981", display: "inline-block", boxShadow: "0 0 6px #10b981" }} />
              Senior Consultant Online
            </span>
          </div>
        </div>

        <button
          onClick={onClose}
          style={{
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.15)",
            borderRadius: "8px",
            color: "#94a3b8",
            cursor: "pointer",
            padding: "0.35rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 0.15s ease",
          }}
        >
          <Icon name="x" size={18} />
        </button>
      </div>

      {/* WhatsApp Fast Direct Bar */}
      <a
        href={COMPANY_INFO.whatsappLink || `https://wa.me/${COMPANY_INFO.whatsapp.replace(/[^0-9]/g, "")}`}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          background: "rgba(37, 211, 102, 0.12)",
          borderBottom: "1px solid rgba(37, 211, 102, 0.25)",
          padding: "0.55rem 1rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          textDecoration: "none",
          color: "#4ade80",
          fontSize: "0.78125rem",
          fontWeight: 600,
        }}
      >
        <span style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}>
          <Icon name="messageSquare" size={14} />
          <span>Prefer WhatsApp? UK Desk ({COMPANY_INFO.whatsapp})</span>
        </span>
        <span style={{ fontSize: "0.7rem", background: "#25d366", color: "#040812", padding: "0.15rem 0.5rem", borderRadius: "10px", fontWeight: 700 }}>
          Open Chat
        </span>
      </a>

      {/* Messages Area */}
      <div style={{
        flex: 1,
        padding: "1.25rem",
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
        gap: "0.875rem",
        background: "rgba(6, 13, 25, 0.55)",
      }}>
        <div style={{ textAlign: "center", margin: "0.25rem 0 0.5rem" }}>
          <span style={{
            fontSize: "0.6875rem",
            color: "var(--slate-500)",
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.1)",
            padding: "0.2rem 0.75rem",
            borderRadius: "20px",
            backdropFilter: "blur(6px)",
          }}>
            Secure Encrypted Recruitment Channel · OARL Official Support
          </span>
        </div>

        {/* Consultant greeting if no messages */}
        {messages.length === 0 && (
          <div style={{ alignSelf: "flex-start", maxWidth: "82%" }}>
            <div style={{
              background: "rgba(30, 58, 99, 0.85)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "#e2e8f0",
              padding: "0.75rem 1rem",
              borderRadius: "14px 14px 14px 2px",
              fontSize: "0.875rem",
              lineHeight: 1.5,
              boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
            }}>
              Hello! Welcome to the Olorunayo Afigbeirinajo Recruitment Limited official support desk. How can we assist you today?
            </div>
            <span style={{ fontSize: "0.6875rem", color: "var(--slate-500)", marginTop: "0.3rem", display: "block" }}>
              Senior Recruiter · Now
            </span>
          </div>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            style={{
              alignSelf: msg.isSelf ? "flex-end" : "flex-start",
              maxWidth: "82%",
              display: "flex",
              flexDirection: "column",
              alignItems: msg.isSelf ? "flex-end" : "flex-start",
            }}
          >
            <div style={{
              background: msg.isSelf
                ? "linear-gradient(135deg, rgba(207, 168, 78, 0.9) 0%, rgba(181, 141, 52, 0.9) 100%)"
                : "rgba(30, 58, 99, 0.85)",
              backdropFilter: "blur(10px)",
              border: msg.isSelf ? "1px solid rgba(255,255,255,0.4)" : "1px solid rgba(255,255,255,0.1)",
              color: msg.isSelf ? "#040812" : "#e2e8f0",
              padding: "0.7rem 1rem",
              borderRadius: msg.isSelf ? "14px 14px 2px 14px" : "14px 14px 14px 2px",
              fontSize: "0.875rem",
              lineHeight: 1.5,
              boxShadow: msg.isSelf ? "0 4px 12px rgba(207, 168, 78, 0.25)" : "0 4px 12px rgba(0,0,0,0.25)",
              fontWeight: msg.isSelf ? 600 : 400,
            }}>
              {msg.text}
            </div>
            <span style={{ fontSize: "0.6875rem", color: "var(--slate-500)", marginTop: "0.3rem" }}>
              {msg.sender} · {msg.time}
            </span>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <form
        onSubmit={handleSend}
        style={{
          padding: "0.875rem 1rem",
          borderTop: "1px solid rgba(255,255,255,0.1)",
          display: "flex",
          gap: "0.5rem",
          alignItems: "center",
          background: "rgba(10, 20, 40, 0.95)",
          backdropFilter: "blur(12px)",
        }}
      >
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type your inquiry..."
          style={{
            flex: 1,
            padding: "0.7rem 1rem",
            borderRadius: "10px",
            border: "1px solid rgba(255,255,255,0.15)",
            background: "rgba(12, 26, 51, 0.85)",
            backdropFilter: "blur(8px)",
            fontSize: "0.875rem",
            color: "#ffffff",
            outline: "none",
            fontFamily: "var(--font-sans)",
            transition: "border-color 0.15s ease",
          }}
          onFocus={(e) => (e.target.style.borderColor = "var(--gold-400)")}
          onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.15)")}
        />
        <button
          type="submit"
          className="btn btn-gold"
          style={{ padding: "0.7rem 1rem", fontSize: "0.875rem", borderRadius: "10px" }}
        >
          <Icon name="arrowRight" size={16} />
        </button>
      </form>
    </div>
  );
}
