import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";

export interface TextBlockProps {
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  titleSize?: number;
  subtitleSize?: number;
  titleColor?: string;
  subtitleColor?: string;
  delay?: number;
  gap?: number;
}

export const TextBlock: React.FC<TextBlockProps> = ({
  title,
  subtitle,
  align = "center",
  titleSize = 58,
  subtitleSize = 28,
  titleColor = "#031019",
  subtitleColor = "#64748B",
  delay = 0,
  gap = 24,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animation for the main title
  const titleProgress = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 15, mass: 0.8 },
  });

  // Animation for the subtitle (delayed slightly for sequential look)
  const subtitleProgress = spring({
    frame: Math.max(0, frame - delay - 12),
    fps,
    config: { damping: 15, mass: 0.8 },
  });

  const titleY = interpolate(titleProgress, [0, 1], [40, 0]);
  const titleOpacity = titleProgress;

  const subtitleY = interpolate(subtitleProgress, [0, 1], [30, 0]);
  const subtitleOpacity = subtitleProgress;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: align === "center" ? "center" : "flex-start",
        textAlign: align === "center" ? "center" : "left",
        width: "100%",
        padding: "0 60px",
        zIndex: 5,
      }}
    >
      <h1
        style={{
          fontSize: titleSize,
          fontWeight: 800,
          color: titleColor,
          lineHeight: 1.15,
          letterSpacing: "-2.5px",
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          marginBottom: subtitle ? gap : 0,
        }}
      >
        {title}
      </h1>

      {subtitle && (
        <p
          style={{
            fontSize: subtitleSize,
            fontWeight: 400,
            color: subtitleColor,
            lineHeight: 1.5,
            letterSpacing: "-0.5px",
            opacity: subtitleOpacity,
            transform: `translateY(${subtitleY}px)`,
            maxWidth: 900,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
export default TextBlock;
