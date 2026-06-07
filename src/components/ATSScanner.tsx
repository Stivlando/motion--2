import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

export interface ATSScannerProps {
  duration: number; // scan duration in frames
  delay?: number;
}

export const ATSScanner: React.FC<ATSScannerProps> = ({ duration, delay = 0 }) => {
  const frame = useCurrentFrame();
  const adjustedFrame = Math.max(0, frame - delay);

  // Animate from 0% to 100% height of the container
  const progress = (adjustedFrame % duration) / duration;
  
  // Sine/cos check or linear path. Let's make it a nice smooth scan.
  // Slow down slightly at the top and bottom using Easing-like interpolation.
  const scanPosition = interpolate(
    progress,
    [0, 1],
    [-2, 102],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        borderRadius: 24, // Matches the CVDocument border radius
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 8,
      }}
    >
      {/* Trailing scanning gradient glow */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: `${scanPosition}%`,
          background: "linear-gradient(180deg, rgba(0, 91, 170, 0) 0%, rgba(0, 91, 170, 0.05) 80%, rgba(0, 91, 170, 0.18) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Laser line */}
      <div
        style={{
          position: "absolute",
          top: `${scanPosition}%`,
          left: 0,
          right: 0,
          height: 6,
          background: "linear-gradient(90deg, transparent 5%, #005BAA 50%, transparent 95%)",
          boxShadow: "0 0 16px rgba(0, 91, 170, 0.8), 0 0 8px rgba(0, 91, 170, 0.5)",
          transform: "translateY(-50%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};
export default ATSScanner;
