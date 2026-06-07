import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

export interface RadarRingsProps {
  delay?: number;
}

export const RadarRings: React.FC<RadarRingsProps> = ({ delay = 0 }) => {
  const frame = useCurrentFrame();
  const adjustedFrame = Math.max(0, frame - delay);

  // Return style for each expanding ring based on standard cycles
  const getRingStyle = (offset: number) => {
    const cycle = 80; // duration of one ring expansion cycle
    const progress = ((adjustedFrame + offset) % cycle) / cycle;
    
    // Scale starts small and grows
    const scale = interpolate(progress, [0, 1], [0.7, 2.5]);
    
    // Opacity fades in quickly, then slowly fades out to zero as it reaches the edge
    const opacity = interpolate(progress, [0, 0.15, 0.8, 1], [0, 0.18, 0.1, 0]);

    return {
      position: "absolute" as const,
      border: "1.5px solid #005BAA",
      borderRadius: "50%",
      width: 460,
      height: 460,
      transform: `scale(${scale})`,
      opacity: opacity,
      pointerEvents: "none" as const,
    };
  };

  return (
    <div
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        width: 0,
        height: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: "translate(-50%, -50%)",
        pointerEvents: "none",
      }}
    >
      <div style={getRingStyle(0)} />
      <div style={getRingStyle(25)} />
      <div style={getRingStyle(50)} />
    </div>
  );
};
export default RadarRings;
