import React from "react";

export interface CVDocumentProps {
  state?: "normal" | "problematic" | "optimized";
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

export const CVDocument: React.FC<CVDocumentProps> = ({
  state = "normal",
  width = 540,
  height = 760,
  style,
}) => {
  const isProblematic = state === "problematic";
  const isOptimized = state === "optimized";

  // State-specific styles
  const borderColor = isOptimized
    ? "#16C784"
    : isProblematic
    ? "rgba(239, 68, 68, 0.4)"
    : "#E2E8F0";

  const glowStyle = isOptimized
    ? { boxShadow: "0 25px 60px rgba(22, 199, 132, 0.15), 0 0 1px rgba(22, 199, 132, 0.2)" }
    : isProblematic
    ? { boxShadow: "0 25px 60px rgba(239, 68, 68, 0.08), 0 0 1px rgba(239, 68, 68, 0.1)" }
    : { boxShadow: "0 20px 50px rgba(15, 23, 42, 0.06), 0 0 1px rgba(15, 23, 42, 0.08)" };

  return (
    <div
      style={{
        width,
        height,
        backgroundColor: "#FFFFFF",
        borderRadius: 24,
        border: `2px solid ${borderColor}`,
        padding: "36px",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        overflow: "hidden",
        boxSizing: "border-box",
        transition: "border-color 0.3s ease",
        ...glowStyle,
        ...style,
      }}
    >
      {/* CV Header */}
      <div style={{ display: "flex", alignItems: "center", marginBottom: 30, gap: 16 }}>
        {/* Mock Avatar / Initials */}
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: "50%",
            background: isOptimized
              ? "linear-gradient(135deg, #16C784 0%, #10B981 100%)"
              : isProblematic
              ? "#EF4444"
              : "#E2E8F0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 700,
            fontSize: 20,
            color: isOptimized || isProblematic ? "#FFFFFF" : "#64748B",
          }}
        >
          {isOptimized ? "✓" : isProblematic ? "!" : "JD"}
        </div>
        
        {/* Name and Title Lines */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
          <div
            style={{
              width: "60%",
              height: 18,
              borderRadius: 4,
              backgroundColor: isOptimized ? "#031019" : isProblematic ? "#EF4444" : "#64748B",
              opacity: isProblematic ? 0.7 : 1,
            }}
          />
          <div
            style={{
              width: "40%",
              height: 10,
              borderRadius: 3,
              backgroundColor: isOptimized ? "#005BAA" : "#94A3B8",
            }}
          />
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: 1.5, backgroundColor: "#F1F5F9", marginBottom: 24 }} />

      {/* CV Two-Column Body */}
      <div style={{ display: "flex", flex: 1, gap: 24 }}>
        {/* Left Column (Sidebar) */}
        <div style={{ width: "32%", display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Section: Contacts */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ width: "80%", height: 10, borderRadius: 2, backgroundColor: "#CBD5E1" }} />
            <div style={{ width: "100%", height: 6, borderRadius: 1.5, backgroundColor: "#E2E8F0" }} />
            <div style={{ width: "90%", height: 6, borderRadius: 1.5, backgroundColor: "#E2E8F0" }} />
          </div>

          {/* Section: Skills */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ width: "60%", height: 10, borderRadius: 2, backgroundColor: "#CBD5E1" }} />
            
            {/* Tag pills */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 4 }}>
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  style={{
                    padding: "3px 8px",
                    borderRadius: 4,
                    backgroundColor: isOptimized ? "#EAF3FF" : "#F1F5F9",
                    border: `1.5px solid ${isOptimized ? "#005BAA" : "transparent"}`,
                    width: i === 1 ? "40px" : i === 2 ? "55px" : i === 3 ? "35px" : "48px",
                    height: 12,
                    boxSizing: "border-box",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Local / Angola Context tag */}
          {isOptimized && (
            <div
              style={{
                marginTop: "auto",
                backgroundColor: "#E9FBF3",
                border: "1px solid #16C784",
                borderRadius: 8,
                padding: "8px 12px",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <span style={{ color: "#16C784", fontSize: 12, fontWeight: 700 }}>★</span>
              <span style={{ color: "#10B981", fontSize: 10, fontWeight: 700, letterSpacing: "0.5px" }}>
                ATS READY
              </span>
            </div>
          )}
        </div>

        {/* Right Column (Experience) */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 24 }}>
          {/* Work Block 1 */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div
              style={{
                width: "70%",
                height: 12,
                borderRadius: 3,
                backgroundColor: isOptimized ? "#031019" : "#475569",
              }}
            />
            <div style={{ width: "40%", height: 8, borderRadius: 2, backgroundColor: "#94A3B8" }} />
            
            {/* Body lines */}
            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 4 }}>
              <div
                style={{
                  width: "100%",
                  height: 6,
                  borderRadius: 1.5,
                  backgroundColor: isProblematic ? "#EF4444" : "#E2E8F0",
                  opacity: isProblematic ? 0.35 : 1,
                }}
              />
              <div style={{ width: "95%", height: 6, borderRadius: 1.5, backgroundColor: "#E2E8F0" }} />
              <div style={{ width: "80%", height: 6, borderRadius: 1.5, backgroundColor: "#E2E8F0" }} />
            </div>
          </div>

          {/* Work Block 2 */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ width: "65%", height: 12, borderRadius: 3, backgroundColor: "#475569" }} />
            <div style={{ width: "35%", height: 8, borderRadius: 2, backgroundColor: "#94A3B8" }} />
            
            {/* Body lines */}
            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 4 }}>
              <div style={{ width: "100%", height: 6, borderRadius: 1.5, backgroundColor: "#E2E8F0" }} />
              <div
                style={{
                  width: "90%",
                  height: 6,
                  borderRadius: 1.5,
                  backgroundColor: isProblematic ? "#EF4444" : "#E2E8F0",
                  opacity: isProblematic ? 0.35 : 1,
                }}
              />
              <div style={{ width: "60%", height: 6, borderRadius: 1.5, backgroundColor: "#E2E8F0" }} />
            </div>
          </div>
        </div>
      </div>

      {/* Overlay Alert Cards for Problematic State */}
      {isProblematic && (
        <>
          {/* Alert 1 */}
          <div
            style={{
              position: "absolute",
              top: "35%",
              right: "8%",
              width: 250,
              backgroundColor: "#FFFBEB",
              border: "1.5px solid #F59E0B",
              borderRadius: 12,
              padding: "10px 14px",
              boxShadow: "0 10px 20px rgba(245, 158, 11, 0.15)",
              display: "flex",
              alignItems: "center",
              gap: 10,
              zIndex: 10,
            }}
          >
            <div
              style={{
                width: 24,
                height: 24,
                borderRadius: "50%",
                backgroundColor: "#F59E0B",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "bold",
                fontSize: 14,
              }}
            >
              !
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#92400E" }}>Palavras-chave fracas</span>
            </div>
          </div>

          {/* Alert 2 */}
          <div
            style={{
              position: "absolute",
              bottom: "24%",
              left: "8%",
              width: 250,
              backgroundColor: "#FEF2F2",
              border: "1.5px solid #EF4444",
              borderRadius: 12,
              padding: "10px 14px",
              boxShadow: "0 10px 20px rgba(239, 68, 68, 0.15)",
              display: "flex",
              alignItems: "center",
              gap: 10,
              zIndex: 10,
            }}
          >
            <div
              style={{
                width: 24,
                height: 24,
                borderRadius: "50%",
                backgroundColor: "#EF4444",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "bold",
                fontSize: 14,
              }}
            >
              ✕
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: "#991B1B" }}>Compatibilidade ATS baixa</span>
            </div>
          </div>
        </>
      )}

      {/* Overlay Success Tag for Optimized State */}
      {isOptimized && (
        <div
          style={{
            position: "absolute",
            top: 24,
            right: 24,
            backgroundColor: "#E9FBF3",
            border: "1.5px solid #16C784",
            borderRadius: 20,
            padding: "6px 14px",
            boxShadow: "0 4px 12px rgba(22, 199, 132, 0.1)",
            display: "flex",
            alignItems: "center",
            gap: 6,
            zIndex: 10,
          }}
        >
          <div
            style={{
              width: 16,
              height: 16,
              borderRadius: "50%",
              backgroundColor: "#16C784",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 10,
              fontWeight: 800,
            }}
          >
            ✓
          </div>
          <span style={{ fontSize: 11, fontWeight: 700, color: "#10B981" }}>Layout Aprovado</span>
        </div>
      )}
    </div>
  );
};
export default CVDocument;
