import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";

export interface OptimizationPlanCardProps {
  delay?: number;
}

export const OptimizationPlanCard: React.FC<OptimizationPlanCardProps> = ({ delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const adjustedFrame = Math.max(0, frame - delay);

  // Recommendations data
  const items = [
    { text: "Melhorar palavras-chave", entryFrame: 15, checkFrame: 50 },
    { text: "Reorganizar experiência", entryFrame: 45, checkFrame: 80 },
    { text: "Aumentar compatibilidade ATS", entryFrame: 75, checkFrame: 110 },
    { text: "Destacar competências relevantes", entryFrame: 105, checkFrame: 140 },
  ];

  // Plan Card appearance animation
  const cardProgress = spring({
    frame: adjustedFrame,
    fps,
    config: { damping: 15 },
  });

  const cardOpacity = cardProgress;
  const cardScale = interpolate(cardProgress, [0, 1], [0.94, 1]);

  return (
    <div
      style={{
        width: 580,
        backgroundColor: "#FFFFFF",
        borderRadius: 24,
        padding: "36px",
        boxShadow: "0 25px 50px rgba(15, 23, 42, 0.06), 0 0 1px rgba(15, 23, 42, 0.08)",
        border: "1px solid #E2E8F0",
        opacity: cardOpacity,
        transform: `scale(${cardScale})`,
        display: "flex",
        flexDirection: "column",
        gap: 24,
        boxSizing: "border-box",
      }}
    >
      {/* Card Title */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ fontSize: 24, fontWeight: 800, color: "#031019", letterSpacing: "-0.8px" }}>
          Plano de Otimização
        </h2>
        {/* Animated Progress Indicator */}
        <div
          style={{
            padding: "6px 12px",
            borderRadius: 12,
            backgroundColor: "#EAF3FF",
            fontSize: 12,
            fontWeight: 700,
            color: "#005BAA",
          }}
        >
          IA Ativa
        </div>
      </div>

      <div style={{ height: 1, backgroundColor: "#E2E8F0" }} />

      {/* Checklist items */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {items.map((item, index) => {
          // Entry animation
          const itemProgress = spring({
            frame: Math.max(0, adjustedFrame - item.entryFrame),
            fps,
            config: { damping: 16 },
          });

          // Check mark animation
          const checkProgress = spring({
            frame: Math.max(0, adjustedFrame - item.checkFrame),
            fps,
            config: { damping: 12 },
          });

          const opacity = itemProgress;
          const translateY = interpolate(itemProgress, [0, 1], [15, 0]);

          // Interpolate styles based on completion
          const isChecked = checkProgress > 0.5;

          return (
            <div
              key={index}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                opacity,
                transform: `translateY(${translateY}px)`,
                padding: "12px 16px",
                borderRadius: 16,
                backgroundColor: isChecked ? "#E9FBF3" : "#F8FAFC",
                border: `1.5px solid ${isChecked ? "#16C784" : "#F1F5F9"}`,
                transition: "background-color 0.25s ease, border-color 0.25s ease",
              }}
            >
              {/* Checkbox circle indicator */}
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  border: `2px solid ${isChecked ? "#16C784" : "#CBD5E1"}`,
                  backgroundColor: isChecked ? "#16C784" : "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#FFFFFF",
                  fontWeight: 800,
                  fontSize: 14,
                  transition: "background-color 0.25s ease, border-color 0.25s ease",
                  transform: `scale(${interpolate(checkProgress, [0, 0.5, 1], [1, 1.15, 1])})`,
                }}
              >
                {isChecked ? "✓" : ""}
              </div>
              
              {/* Recommendation message text */}
              <span
                style={{
                  fontSize: 16,
                  fontWeight: isChecked ? 600 : 500,
                  color: isChecked ? "#10B981" : "#475569",
                  transition: "color 0.25s ease",
                }}
              >
                {item.text}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default OptimizationPlanCard;
