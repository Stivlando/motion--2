import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

export interface FloatingBlockProps {
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  width: number; // px
  height: number; // px
  delay?: number;
  speed?: number;
  rotation?: number; // degrees
  opacity?: number;
  color?: string;
  borderRadius?: number;
  blur?: boolean;
}

export const FloatingBlock: React.FC<FloatingBlockProps> = ({
  x,
  y,
  width,
  height,
  delay = 0,
  speed = 1,
  rotation = 0,
  opacity = 0.15,
  color = "#FFFFFF",
  borderRadius = 24,
  blur = false,
}) => {
  const frame = useCurrentFrame();
  const adjustedFrame = Math.max(0, frame - delay);

  // Slow smooth float logic
  const floatY = interpolate(
    Math.sin(adjustedFrame * 0.008 * speed),
    [-1, 1],
    [-30, 30]
  );

  const floatX = interpolate(
    Math.cos(adjustedFrame * 0.008 * speed),
    [-1, 1],
    [-20, 20]
  );

  const rotate = interpolate(
    Math.sin(adjustedFrame * 0.004 * speed),
    [-1, 1],
    [rotation - 6, rotation + 6]
  );

  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        width,
        height,
        backgroundColor: color,
        borderRadius,
        opacity,
        boxShadow: "0 10px 30px rgba(15, 23, 42, 0.05), 0 1px 3px rgba(15, 23, 42, 0.02)",
        border: "1px solid rgba(226, 232, 240, 0.6)",
        transform: `translate(${floatX}px, ${floatY}px) rotate(${rotate}deg)`,
        filter: blur ? "blur(6px)" : "none",
        pointerEvents: "none",
      }}
    />
  );
};
export default FloatingBlock;
