import React from "react";
import { usePlatform } from "../context/PlatformContext";
import { Icon } from "./Icons";

export default function NotificationDropdown({ isOpen, onClose }) {
  const { currentCandidate, deleteNotification, clearAllNotifications } = usePlatform();

  if (!isOpen) return null;

  const notifications = currentCandidate?.notifications || [];

  const handleClearAll = () => {
    clearAllNotifications();
  };

  const handleDelete = (id) => {
    deleteNotification(id);
  };

  return (
    <div style={{
      position: "absolute",
      top: "calc(100% + 12px)",
      right: 0,
      width: "380px",
      maxWidth: "calc(100vw - 32px)",
      background: "rgba(8, 18, 36, 0.96)",
      backdropFilter: "blur(28px) saturate(200%)",
      WebkitBackdropFilter: "blur(28px) saturate(200%)",
      border: "1px solid rgba(207, 168, 78, 0.35)",
      borderRadius: "18px",
      boxShadow: "0 25px 60px rgba(0, 0, 0, 0.6), 0 0 30px rgba(207, 168, 78, 0.2)",
      zIndex: 1050,
      overflow: "hidden",
      animation: "scaleUp 0.15s ease-out",
      color: "#ffffff",
    }}>
      {/* Header */}
      <div style={{
        padding: "1rem 1.25rem",
        borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "rgba(12, 26, 51, 0.8)",
        backdropFilter: "blur(12px)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <Icon name="bell" size={16} color="var(--gold-400)" />
          <span style={{ fontWeight: 700, fontSize: "0.875rem", color: "#ffffff" }}>
            Application Alerts
          </span>
          {notifications.length > 0 && (
            <span style={{
              background: "rgba(207, 168, 78, 0.2)",
              color: "var(--gold-400)",
              border: "1px solid rgba(207, 168, 78, 0.4)",
              fontSize: "0.6875rem",
              fontWeight: 800,
              padding: "0.1rem 0.4rem",
              borderRadius: "20px",
            }}>
              {notifications.length}
            </span>
          )}
        </div>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          {notifications.length > 0 && (
            <button
              onClick={handleClearAll}
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: "6px",
                color: "#94a3b8",
                cursor: "pointer",
                padding: "0.2rem 0.5rem",
                fontSize: "0.75rem",
              }}
            >
              Clear All
            </button>
          )}
          <button
            onClick={onClose}
            style={{
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: "6px",
              color: "#94a3b8",
              cursor: "pointer",
              padding: "0.2rem",
              display: "flex",
            }}
          >
            <Icon name="x" size={16} />
          </button>
        </div>
      </div>

      {/* Notification List */}
      <div style={{ maxHeight: "380px", overflowY: "auto", padding: "0.5rem 0" }}>
        {notifications.length === 0 ? (
          <div style={{ padding: "2.5rem", textAlign: "center", color: "var(--slate-500)", fontSize: "0.875rem" }}>
            <Icon name="bell" size={28} color="var(--slate-600)" style={{ margin: "0 auto 0.75rem auto" }} />
            <p style={{ margin: 0 }}>No new notifications</p>
          </div>
        ) : (
          notifications.map((n, idx) => (
            <div
              key={n.id}
              style={{
                padding: "0.875rem 1.25rem",
                borderBottom: idx < notifications.length - 1 ? "1px solid rgba(255,255,255,0.07)" : "none",
                display: "flex",
                gap: "0.875rem",
                background: !n.read ? "rgba(207, 168, 78, 0.05)" : "transparent",
                transition: "background 0.15s ease",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", gap: "0.875rem" }}>
                <div
                  style={{
                    marginTop: "0.15rem",
                    width: "32px",
                    height: "32px",
                    borderRadius: "10px",
                    background: n.type === "success"
                      ? "rgba(16, 185, 129, 0.18)"
                      : n.type === "warning"
                      ? "rgba(207, 168, 78, 0.18)"
                      : "rgba(255, 255, 255, 0.08)",
                    border: "1px solid " + (n.type === "success"
                      ? "rgba(16, 185, 129, 0.4)"
                      : n.type === "warning"
                      ? "rgba(207, 168, 78, 0.4)"
                      : "rgba(255, 255, 255, 0.12)"),
                    color: n.type === "success" ? "#34d399" : n.type === "warning" ? "var(--gold-400)" : "var(--slate-300)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Icon
                    name={n.type === "success" ? "checkCircle" : n.type === "warning" ? "alertTriangle" : "fileText"}
                    size={16}
                  />
                </div>
                <div>
                  <h5 style={{ fontSize: "0.8125rem", fontWeight: 700, color: "#ffffff", marginBottom: "0.2rem" }}>
                    {n.title}
                  </h5>
                  <p style={{ fontSize: "0.78125rem", color: "var(--slate-300)", lineHeight: 1.45, margin: 0 }}>
                    {n.message}
                  </p>
                  <span style={{ fontSize: "0.6875rem", color: "var(--slate-500)", display: "block", marginTop: "0.35rem" }}>
                    {n.time}
                  </span>
                </div>
              </div>
              <button
                onClick={() => handleDelete(n.id)}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "var(--slate-400)",
                  cursor: "pointer",
                  padding: "0.2rem",
                }}
                title="Delete notification"
              >
                <Icon name="x" size={14} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// Duplicate NotificationDropdown component removed
