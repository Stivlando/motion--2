import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import TextBlock from "../components/TextBlock";
import CVDocument from "../components/CVDocument";
import ATSScanner from "../components/ATSScanner";

type SceneProps = {
  duration: number;
};

export const ProblemScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance of CV document (starts at frame 10)
  const cvProgress = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 15 },
  });
  const cvScale = interpolate(cvProgress, [0, 1], [0.72, 0.82]);
  const cvY = interpolate(cvProgress, [0, 1], [100, 0]);

  // Alert Card 1: Pouca compatibilidade ATS (appears at frame 45)
  const alert1Progress = spring({
    frame: Math.max(0, frame - 45),
    fps,
    config: { damping: 12, mass: 0.8 },
  });
  const alert1Scale = interpolate(alert1Progress, [0, 1], [0, 1]);
  const alert1Opacity = alert1Progress;

  // Alert Card 2: Palavras-chave fracas (appears at frame 70)
  const alert2Progress = spring({
    frame: Math.max(0, frame - 70),
    fps,
    config: { damping: 12, mass: 0.8 },
  });
  const alert2Scale = interpolate(alert2Progress, [0, 1], [0, 1]);
  const alert2Opacity = alert2Progress;

  // Alert Card 3: Estrutura pouco clara (appears at frame 95)
  const alert3Progress = spring({
    frame: Math.max(0, frame - 95),
    fps,
    config: { damping: 12, mass: 0.8 },
  });
  const alert3Scale = interpolate(alert3Progress, [0, 1], [0, 1]);
  const alert3Opacity = alert3Progress;

  // Low Score Badge (42/100) (appears at frame 115)
  const scoreProgress = spring({
    frame: Math.max(0, frame - 115),
    fps,
    config: { damping: 10, mass: 1 },
  });
  const scoreScale = interpolate(scoreProgress, [0, 1], [0.5, 1]);
  const scoreOpacity = scoreProgress;

  // Scene transition out: fade out from frame 157 to 165
  const sceneOpacity = interpolate(frame, [157, 165], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        opacity: sceneOpacity,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        paddingTop: "140px",
        boxSizing: "border-box",
      }}
    >
      {/* Problem Heading */}
      <TextBlock
        title="O teu CV pode estar a ser ignorado antes da entrevista."
        delay={10}
        titleColor="#031019"
      />

      {/* CV Document & Scanner Wrapper */}
      <div
        style={{
          marginTop: "60px",
          position: "relative",
          opacity: cvProgress,
          transform: `scale(${cvScale}) translateY(${cvY}px)`,
          zIndex: 8,
        }}
      >
        {/* Pass problematic layout styling but render alerts locally for timing */}
        <CVDocument state="normal" style={{ borderColor: "rgba(239, 68, 68, 0.15)" }} />

        {/* ATS Laser Scanner (runs loop scan from frame 30 to 140) */}
        {frame >= 30 && <ATSScanner duration={100} delay={30} />}

        {/* Alert 1: Pouca compatibilidade ATS */}
        <div
          style={{
            position: "absolute",
            top: "25%",
            right: "-40px",
            width: "320px",
            backgroundColor: "#FEF2F2",
            border: "2px solid #EF4444",
            borderRadius: 16,
            padding: "14px 20px",
            boxShadow: "0 12px 24px rgba(239, 68, 68, 0.12)",
            display: "flex",
            alignItems: "center",
            gap: 12,
            opacity: alert1Opacity,
            transform: `scale(${alert1Scale}) rotate(3deg)`,
            boxSizing: "border-box",
            zIndex: 10,
          }}
        >
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: "50%",
              backgroundColor: "#EF4444",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
              fontSize: 14,
            }}
          >
            ✕
          </div>
          <span style={{ fontSize: 15, fontWeight: 700, color: "#991B1B" }}>
            Pouca compatibilidade ATS
          </span>
        </div>

        {/* Alert 2: Palavras-chave fracas */}
        <div
          style={{
            position: "absolute",
            top: "48%",
            left: "-50px",
            width: "320px",
            backgroundColor: "#FFFBEB",
            border: "2px solid #F59E0B",
            borderRadius: 16,
            padding: "14px 20px",
            boxShadow: "0 12px 24px rgba(245, 158, 11, 0.12)",
            display: "flex",
            alignItems: "center",
            gap: 12,
            opacity: alert2Opacity,
            transform: `scale(${alert2Scale}) rotate(-2deg)`,
            boxSizing: "border-box",
            zIndex: 10,
          }}
        >
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: "50%",
              backgroundColor: "#F59E0B",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
              fontSize: 14,
            }}
          >
            !
          </div>
          <span style={{ fontSize: 15, fontWeight: 700, color: "#92400E" }}>
            Palavras-chave fracas
          </span>
        </div>

        {/* Alert 3: Estrutura pouco clara */}
        <div
          style={{
            position: "absolute",
            bottom: "22%",
            right: "-30px",
            width: "320px",
            backgroundColor: "#FEF2F2",
            border: "2px solid #EF4444",
            borderRadius: 16,
            padding: "14px 20px",
            boxShadow: "0 12px 24px rgba(239, 68, 68, 0.12)",
            display: "flex",
            alignItems: "center",
            gap: 12,
            opacity: alert3Opacity,
            transform: `scale(${alert3Scale}) rotate(1deg)`,
            boxSizing: "border-box",
            zIndex: 10,
          }}
        >
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: "50%",
              backgroundColor: "#EF4444",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
              fontSize: 14,
            }}
          >
            ✕
          </div>
          <span style={{ fontSize: 15, fontWeight: 700, color: "#991B1B" }}>
            Estrutura pouco clara
          </span>
        </div>

        {/* Diagnostic Score Badge (42/100) */}
        <div
          style={{
            position: "absolute",
            bottom: "-30px",
            left: "50%",
            transform: `translateX(-50%) scale(${scoreScale})`,
            opacity: scoreOpacity,
            backgroundColor: "#EF4444",
            border: "2px solid #FFFFFF",
            borderRadius: "50px",
            padding: "12px 28px",
            boxShadow: "0 15px 30px rgba(239, 68, 68, 0.3)",
            display: "flex",
            alignItems: "center",
            gap: 10,
            whiteSpace: "nowrap",
            zIndex: 15,
          }}
        >
          <span style={{ fontSize: 13, fontWeight: 800, color: "#FFFFFF", textTransform: "uppercase", letterSpacing: "1px" }}>
            Score ATS:
          </span>
          <span style={{ fontSize: 22, fontWeight: 900, color: "#FFFFFF" }}>
            42 / 100
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
export default ProblemScene;
