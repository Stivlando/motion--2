import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";

export interface AngolaContextPanelProps {
  delay?: number;
}

export const AngolaContextPanel: React.FC<AngolaContextPanelProps> = ({ delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const adjustedFrame = Math.max(0, frame - delay);

  // Spring animation for panel appearance
  const panelProgress = spring({
    frame: adjustedFrame,
    fps,
    config: { damping: 15 },
  });

  const opacity = panelProgress;
  const scale = interpolate(panelProgress, [0, 1], [0.94, 1]);

  // Stylized Angola Map Path (Pentagonal outline with Cabinda block and coastal curvature)
  const angolaMapPath = "M 32 12 L 35 12 L 35 16 L 39 16 L 68 18 L 74 38 L 92 38 L 86 68 L 82 86 L 34 86 L 34 68 L 30 52 L 32 36 L 28 24 Z";

  // Micro-cards labels and custom offset coords
  const cards = [
    { text: "CV Otimizado", x: "12%", y: "20%", delayOffset: 15 },
    { text: "Compatível ATS", x: "55%", y: "15%", delayOffset: 30 },
    { text: "Carta com IA", x: "10%", y: "65%", delayOffset: 45 },
    { text: "LinkedIn Pronto", x: "52%", y: "72%", delayOffset: 60 },
  ];

  return (
    <div
      style={{
        position: "relative",
        width: 600,
        height: 600,
        opacity,
        transform: `scale(${scale})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
      }}
    >
      {/* Stylized Angola map outline in background */}
      <svg
        viewBox="0 0 100 100"
        style={{
          width: "80%",
          height: "80%",
          position: "absolute",
          opacity: 0.12,
          filter: "drop-shadow(0px 10px 20px rgba(0, 91, 170, 0.15))",
        }}
      >
        <path
          d={angolaMapPath}
          fill="none"
          stroke="#005BAA"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Abstract grid lines representing networks/connection points */}
        <circle cx="34" cy="14" r="1.5" fill="#005BAA" />
        <circle cx="50" cy="17" r="1.5" fill="#005BAA" />
        <circle cx="68" cy="18" r="1.5" fill="#005BAA" />
        <circle cx="74" cy="38" r="1.5" fill="#005BAA" />
        <circle cx="92" cy="38" r="1.5" fill="#005BAA" />
        <circle cx="82" cy="86" r="1.5" fill="#005BAA" />
        <circle cx="34" cy="86" r="1.5" fill="#005BAA" />
        <circle cx="30" cy="52" r="1.5" fill="#005BAA" />
        
        {/* Connection Network Lines */}
        <line x1="34" y1="14" x2="50" y2="17" stroke="#005BAA" strokeWidth="0.4" strokeDasharray="2 2" />
        <line x1="50" y1="17" x2="74" y2="38" stroke="#005BAA" strokeWidth="0.4" strokeDasharray="2 2" />
        <line x1="74" y1="38" x2="30" y2="52" stroke="#005BAA" strokeWidth="0.4" strokeDasharray="2 2" />
        <line x1="30" y1="52" x2="34" y2="86" stroke="#005BAA" strokeWidth="0.4" strokeDasharray="2 2" />
        <line x1="34" y1="86" x2="82" y2="86" stroke="#005BAA" strokeWidth="0.4" strokeDasharray="2 2" />
        <line x1="82" y1="86" x2="92" y2="38" stroke="#005BAA" strokeWidth="0.4" strokeDasharray="2 2" />
      </svg>

      {/* Network Blinking Nodes */}
      {[
        { cx: 34, cy: 14, delay: 10 },
        { cx: 74, cy: 38, delay: 30 },
        { cx: 30, cy: 52, delay: 50 },
        { cx: 82, cy: 86, delay: 70 },
      ].map((node, i) => {
        const nodeProgress = Math.max(0, adjustedFrame - node.delay);
        const nodePulse = interpolate(
          Math.sin(nodeProgress * 0.15),
          [-1, 1],
          [0.3, 0.9]
        );
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${node.cx}%`,
              top: `${node.cy}%`,
              width: 14,
              height: 14,
              borderRadius: "50%",
              backgroundColor: "#005BAA",
              transform: "translate(-50%, -50%)",
              boxShadow: "0 0 10px #005BAA, 0 0 20px #005BAA",
              opacity: nodePulse,
            }}
          />
        );
      })}

      {/* Floating Micro-Cards */}
      {cards.map((card, index) => {
        const cardProgress = spring({
          frame: Math.max(0, adjustedFrame - card.delayOffset),
          fps,
          config: { damping: 14 },
        });

        const cardOpacity = cardProgress;
        const cardScale = interpolate(cardProgress, [0, 1], [0.8, 1]);
        const cardFloat = interpolate(
          Math.sin(adjustedFrame * 0.04 + index * 2),
          [-1, 1],
          [-6, 6]
        );

        return (
          <div
            key={index}
            style={{
              position: "absolute",
              left: card.x,
              top: card.y,
              backgroundColor: "#FFFFFF",
              border: "1.5px solid #E2E8F0",
              borderRadius: 12,
              padding: "12px 18px",
              boxShadow: "0 10px 25px rgba(15, 23, 42, 0.06)",
              opacity: cardOpacity,
              transform: `scale(${cardScale}) translateY(${cardFloat}px)`,
              display: "flex",
              alignItems: "center",
              gap: 8,
              zIndex: 10,
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                backgroundColor: index % 2 === 0 ? "#16C784" : "#005BAA",
              }}
            />
            <span style={{ fontSize: 14, fontWeight: 700, color: "#031019", whiteSpace: "nowrap" }}>
              {card.text}
            </span>
          </div>
        );
      })}

      {/* Center "Mercado Angolano" Flag */}
      <div
        style={{
          position: "absolute",
          backgroundColor: "#0F172A",
          borderRadius: 24,
          padding: "16px 28px",
          boxShadow: "0 15px 35px rgba(15, 23, 42, 0.2)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 4,
          transform: "translateY(15px)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
        }}
      >
        <span style={{ fontSize: 11, fontWeight: 800, color: "#94A3B8", letterSpacing: "1px", textTransform: "uppercase" }}>
          Região Local
        </span>
        <span style={{ fontSize: 18, fontWeight: 800, color: "#FFFFFF", letterSpacing: "-0.5px" }}>
          Mercado Angolano
        </span>
      </div>
    </div>
  );
};
export default AngolaContextPanel;
