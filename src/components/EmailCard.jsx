import React, { useState } from "react";
import Timeline from "./Timeline";
import {
  Mail,
  User,
  Calendar,
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  ChevronDown,
} from "lucide-react";

export default function EmailCard({ email }) {
  const [showEvidence, setShowEvidence] = useState(false);
  const [showChain, setShowChain] = useState(false);

  const confidence = Math.round((email.espConfidence || 0) * 100);

  const statusIcon =
    confidence >= 70 ? (
      <ShieldCheck size={18} color="#16a34a" />
    ) : confidence >= 40 ? (
      <AlertTriangle size={18} color="#f59e0b" />
    ) : (
      <ShieldAlert size={18} color="#dc2626" />
    );

  return (
    <div
      className="email-card"
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: "14px",
        marginBottom: "20px",
        background: "#fff",
        overflow: "hidden",
        boxShadow: "0 4px 10px rgba(0,0,0,0.06)",
        transition: "transform 0.25s ease, box-shadow 0.25s ease",
      }}
    >
      {/* Header strip */}
      <div
        style={{
          background: "linear-gradient(90deg,#6366f1,#3b82f6)",
          color: "white",
          padding: "12px 16px",
        }}
      >
        <div style={{ fontWeight: 600, fontSize: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
          <Mail size={18} /> {email.subject}
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: "16px" }}>
        {/* Meta Info */}
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
          <div style={{ fontSize: "13px", color: "#374151" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "4px" }}>
              <User size={15} /> {email.from}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <Calendar size={15} /> {email.date ? new Date(email.date).toLocaleString() : ""}
            </div>
          </div>

          {/* ESP Confidence Badge */}
          <div style={{ textAlign: "right" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                background: "#f3f4f6",
                padding: "6px 12px",
                borderRadius: "20px",
                fontWeight: 600,
                fontSize: "13px",
              }}
            >
              {statusIcon} {email.esp || "Unknown"}
            </div>
            <div style={{ marginTop: "6px", fontSize: "12px", color: "#6b7280" }}>
              Confidence: {confidence}%
            </div>
          </div>
        </div>

        {/* Receiving Chain */}
        <div style={{ marginTop: "14px" }}>
          <button
            onClick={() => setShowChain(!showChain)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              fontWeight: "500",
              fontSize: "14px",
              cursor: "pointer",
              background: "none",
              border: "none",
              padding: "6px 0",
              color: "#111827",
              width: "100%",
              justifyContent: "space-between",
            }}
          >
            Receiving Chain
            <ChevronDown
              size={16}
              style={{
                transform: showChain ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.2s",
              }}
            />
          </button>
          {showChain && (
            <div style={{ marginTop: "8px" }}>
              <Timeline
                nodes={(email.receivingChain || []).map((s, i) => ({
                  id: i,
                  text: s,
                }))}
              />
            </div>
          )}
        </div>

        {/* Raw Evidence */}
        <div style={{ marginTop: "16px" }}>
          <button
            onClick={() => setShowEvidence(!showEvidence)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              fontWeight: "500",
              fontSize: "14px",
              cursor: "pointer",
              background: "none",
              border: "none",
              padding: "6px 0",
              color: "#111827",
              width: "100%",
              justifyContent: "space-between",
            }}
          >
            Raw Evidence
            <ChevronDown
              size={16}
              style={{
                transform: showEvidence ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.2s",
              }}
            />
          </button>
          {showEvidence && (
            <div
              style={{
                marginTop: "8px",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                overflow: "hidden",
              }}
            >
              {/* Code-like window */}
              <div
                style={{
                  background: "#1e293b",
                  color: "white",
                  padding: "8px 12px",
                  fontSize: "12px",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#ef4444" }} />
                <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#facc15" }} />
                <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#22c55e" }} />
                <span style={{ marginLeft: "8px", fontWeight: "500" }}>Evidence.json</span>
              </div>
              <pre
                style={{
                  margin: 0,
                  background: "#0f172a",
                  color: "#10b981",
                  padding: "12px",
                  fontSize: "12px",
                  whiteSpace: "pre-wrap",
                  wordBreak: "break-word",
                }}
              >
                {JSON.stringify(email.detectionEvidence, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
