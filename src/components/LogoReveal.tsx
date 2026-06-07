import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig, Img, staticFile } from "remotion";

export interface LogoRevealProps {
  progress?: number; // Optional external animation progress override (0 to 1)
  size?: "small" | "normal" | "large";
}

export const LogoReveal: React.FC<LogoRevealProps> = ({ progress, size = "normal" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const animProgress = progress !== undefined
    ? progress
    : spring({
        frame,
        fps,
        config: { damping: 14, mass: 0.8 },
      });

  const opacity = animProgress;
  const scale = interpolate(animProgress, [0, 1], [0.92, 1]);

  // Premium Logo Image width dimensions mapping
  const logoWidth = {
    small: 320,
    normal: 540,
    large: 760,
  }[size];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity,
        transform: `scale(${scale})`,
        pointerEvents: "none",
      }}
    >
      <Img
        src={staticFile("cvscore-logo.png")}
        style={{
          width: logoWidth,
          height: "auto",
        }}
      />
    </div>
  );
};
export default LogoReveal;
