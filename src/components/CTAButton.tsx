import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

export interface CTAButtonProps {
  text: string;
  variant?: "primary" | "secondary";
  delay?: number;
  pulse?: boolean;
  style?: React.CSSProperties;
}

export const CTAButton: React.FC<CTAButtonProps> = ({
  text,
  variant = "primary",
  delay = 0,
  pulse = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const adjustedFrame = Math.max(0, frame - delay);

  // Micro pulse animation using a scale oscillation
  const pulseScale = pulse
    ? interpolate(
        Math.sin(adjustedFrame * 0.1),
        [-1, 1],
        [1, 1.03]
      )
    : 1;

  const isPrimary = variant === "primary";

  // Arrow Right SVG for primary button
  const arrowIcon = (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ marginLeft: 10 }}
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );

  // Download / Android SVG for secondary button
  const downloadIcon = (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#0F172A"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ marginRight: 10 }}
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `scale(${pulseScale})`,
        transition: "transform 0.1s ease-out",
        zIndex: 10,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px 36px",
          borderRadius: "100px",
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: "-0.5px",
          width: "420px",
          height: "64px",
          textAlign: "center",
          boxSizing: "border-box",
          cursor: "pointer",
          // Styling configurations
          backgroundColor: isPrimary ? "#005BAA" : "#FFFFFF",
          color: isPrimary ? "#FFFFFF" : "#0F172A",
          border: isPrimary ? "none" : "2px solid #E2E8F0",
          boxShadow: isPrimary
            ? "0 12px 30px rgba(0, 91, 170, 0.25), 0 2px 4px rgba(0, 91, 170, 0.15)"
            : "0 10px 20px rgba(15, 23, 42, 0.04)",
          ...style,
        }}
      >
        {!isPrimary && downloadIcon}
        <span>{text}</span>
        {isPrimary && arrowIcon}
      </div>
    </div>
  );
};
export default CTAButton;
