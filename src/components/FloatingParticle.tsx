import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

export interface FloatingParticleProps {
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  size: number; // px
  delay?: number;
  speed?: number;
  opacity?: number;
  color?: string;
}

export const FloatingParticle: React.FC<FloatingParticleProps> = ({
  x,
  y,
  size,
  delay = 0,
  speed = 1,
  opacity = 0.25,
  color = "#005BAA",
}) => {
  const frame = useCurrentFrame();
  const adjustedFrame = Math.max(0, frame - delay);

  // Slow smooth oscillation movements
  const floatX = interpolate(
    Math.sin(adjustedFrame * 0.015 * speed),
    [-1, 1],
    [-25, 25]
  );
  
  const floatY = interpolate(
    Math.cos(adjustedFrame * 0.015 * speed),
    [-1, 1],
    [-40, 40]
  );

  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        borderRadius: "50%",
        backgroundColor: color,
        opacity: opacity,
        transform: `translate(${floatX}px, ${floatY}px)`,
        pointerEvents: "none",
        filter: size > 20 ? "blur(2px)" : "none",
      }}
    />
  );
};
export default FloatingParticle;
