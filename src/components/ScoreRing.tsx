import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";

export interface ScoreRingProps {
  startScore?: number;
  endScore?: number;
  duration?: number;
  delay?: number;
  size?: number;
}

export const ScoreRing: React.FC<ScoreRingProps> = ({
  startScore = 42,
  endScore = 87,
  duration = 90,
  delay = 0,
  size = 320,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const adjustedFrame = Math.max(0, frame - delay);
  
  // Spring-based interpolation for organic counting feel
  const progress = spring({
    frame: adjustedFrame,
    fps,
    config: { damping: 15, mass: 1 },
    durationInFrames: duration,
  });

  // Calculate current score based on progress
  const currentScore = Math.round(
    interpolate(progress, [0, 1], [startScore, endScore], {
      extrapolateRight: "clamp",
    })
  );

  // Circle parameters
  const strokeWidth = 28;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  
  // Progress stroke offset
  const strokeDashoffset = circumference - (currentScore / 100) * circumference;

  // Interpolate color dynamically: 0 to 50 is warning/orange, 50 to 80 is primary/blue, > 80 is success/green
  let color = "#F59E0B"; // Amber default
  if (currentScore >= 75) {
    color = "#16C784"; // Success Green
  } else if (currentScore > 50) {
    color = "#005BAA"; // Primary Blue
  }

  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        {/* Background track circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="#E2E8F0"
          strokeWidth={strokeWidth}
        />
        {/* Animated indicator circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          style={{
            transition: "stroke 0.2s ease",
          }}
        />
      </svg>
      
      {/* Center text score layout */}
      <div
        style={{
          position: "absolute",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            fontSize: size * 0.28,
            fontWeight: 800,
            color: "#031019",
            lineHeight: 1,
            letterSpacing: "-2px",
          }}
        >
          {currentScore}
        </span>
        <span
          style={{
            fontSize: size * 0.07,
            fontWeight: 700,
            color: "#64748B",
            textTransform: "uppercase",
            letterSpacing: "1.5px",
            marginTop: 8,
          }}
        >
          Score de IA
        </span>
      </div>
    </div>
  );
};
export default ScoreRing;
