import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { usePlatform } from "../context/PlatformContext";
import { Icon } from "./Icons";

export default function ChatNotificationToast() {
  const { chatToast, dismissChatToast, activeRole, setActiveRole } = usePlatform();
  const navigate = useNavigate();

  useEffect(() => {
    if (chatToast) {
      const timer = setTimeout(() => {
        dismissChatToast();
      }, 7000);
      return () => clearTimeout(timer);
    }
  }, [chatToast, dismissChatToast]);

  if (!chatToast) return null;

  const handleOpenChat = () => {
    dismissChatToast();
    if (activeRole === "admin") {
      navigate("/admin/dashboard");
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        top: "20px",
        right: "20px",
        zIndex: 99999,
        maxWidth: "380px",
        width: "calc(100vw - 40px)",
        background: "rgba(10, 22, 44, 0.95)",
        backdropFilter: "blur(20px) saturate(180%)",
        WebkitBackdropFilter: "blur(20px) saturate(180%)",
        border: "1px solid rgba(207, 168, 78, 0.4)",
        boxShadow: "0 20px 45px rgba(0, 0, 0, 0.5), 0 0 25px rgba(207, 168, 78, 0.25)",
        borderRadius: "16px",
        padding: "1rem 1.15rem",
        animation: "slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
        color: "#ffffff",
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "0.75rem", marginBottom: "0.5rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <span style={{
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            background: "#22c55e",
            display: "inline-block",
            boxShadow: "0 0 8px #22c55e",
            animation: "pulse 1.5s infinite",
          }} />
          <span style={{
            fontSize: "0.6875rem",
            fontWeight: 800,
            color: "var(--gold-400)",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}>
            New Live Chat Message
          </span>
        </div>

        <button
          onClick={dismissChatToast}
          style={{
            background: "none",
            border: "none",
            color: "#94a3b8",
            cursor: "pointer",
            padding: "0.2rem",
            display: "flex",
            alignItems: "center",
          }}
          title="Dismiss"
        >
          <Icon name="x" size={15} />
        </button>
      </div>

      <div style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
        <div style={{
          width: "36px",
          height: "36px",
          borderRadius: "10px",
          background: "linear-gradient(135deg, #0284c7 0%, #0369a1 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#ffffff",
          fontWeight: 800,
          fontSize: "0.875rem",
          flexShrink: 0,
        }}>
          {chatToast.sender ? chatToast.sender.charAt(0).toUpperCase() : "C"}
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "0.2rem" }}>
            <strong style={{ fontSize: "0.875rem", color: "#ffffff", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {chatToast.sender}
            </strong>
            <span style={{ fontSize: "0.6875rem", color: "#94a3b8", marginLeft: "0.5rem" }}>
              {chatToast.time || "Just now"}
            </span>
          </div>

          <p style={{
            fontSize: "0.8125rem",
            color: "#e2e8f0",
            lineHeight: 1.4,
            margin: "0 0 0.65rem 0",
            overflow: "hidden",
            textOverflow: "ellipsis",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
          }}>
            "{chatToast.text}"
          </p>

          <button
            onClick={handleOpenChat}
            style={{
              background: "linear-gradient(135deg, rgba(207, 168, 78, 0.9) 0%, rgba(181, 141, 52, 0.9) 100%)",
              border: "none",
              color: "#040812",
              fontSize: "0.75rem",
              fontWeight: 800,
              padding: "0.35rem 0.85rem",
              borderRadius: "8px",
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.35rem",
              transition: "transform 0.15s ease",
            }}
          >
            <Icon name="messageSquare" size={13} />
            {activeRole === "admin" ? "Open in Admin Chat Console →" : "View Live Chat →"}
          </button>
        </div>
      </div>
    </div>
  );
}
