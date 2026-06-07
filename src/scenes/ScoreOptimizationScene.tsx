import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import TextBlock from "../components/TextBlock";
import ScoreRing from "../components/ScoreRing";
import OptimizationPlanCard from "../components/OptimizationPlanCard";

type SceneProps = {
  duration: number;
};

export const ScoreOptimizationScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance of components
  const scoreRingProgress = spring({
    frame: Math.max(0, frame - 15),
    fps,
    config: { damping: 15 },
  });
  const scoreScale = interpolate(scoreRingProgress, [0, 1], [0.8, 1]);
  const scoreOpacity = scoreRingProgress;

  // Plan Card appearance (starts at frame 30)
  const planProgress = spring({
    frame: Math.max(0, frame - 30),
    fps,
    config: { damping: 15 },
  });
  const planScale = interpolate(planProgress, [0, 1], [0.8, 1]);
  const planOpacity = planProgress;

  // "CV Otimizado" final success badge (appears at frame 170 after checking is complete)
  const badgeProgress = spring({
    frame: Math.max(0, frame - 170),
    fps,
    config: { damping: 10, mass: 0.8 },
  });
  const badgeScale = interpolate(badgeProgress, [0, 1], [0, 1]);
  const badgeOpacity = badgeProgress;

  // Overall scene fade out (frames 260 to 270)
  const sceneOpacity = interpolate(frame, [260, 270], [1, 0], {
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
      {/* Title block */}
      <TextBlock
        title="O teu CV tem potencial. Vamos maximizá-lo."
        delay={10}
        titleColor="#005BAA"
      />

      {/* Main Score Ring Protagonist (animates from 42 to 87 starting at frame 30) */}
      <div
        style={{
          marginTop: "60px",
          position: "relative",
          opacity: scoreOpacity,
          transform: `scale(${scoreScale})`,
          zIndex: 10,
        }}
      >
        <ScoreRing
          startScore={42}
          endScore={87}
          duration={130}
          delay={30}
          size={300}
        />

        {/* Floating Success Badge popped with spring */}
        <div
          style={{
            position: "absolute",
            top: "-15px",
            right: "-25px",
            opacity: badgeOpacity,
            transform: `scale(${badgeScale}) rotate(8deg)`,
            backgroundColor: "#16C784",
            border: "3px solid #FFFFFF",
            borderRadius: "50px",
            padding: "10px 24px",
            boxShadow: "0 10px 25px rgba(22, 199, 132, 0.35)",
            display: "flex",
            alignItems: "center",
            gap: 8,
            zIndex: 15,
          }}
        >
          <span style={{ fontSize: 13, fontWeight: 900, color: "#FFFFFF", textTransform: "uppercase", letterSpacing: "1px" }}>
            ✓ CV Otimizado
          </span>
        </div>
      </div>

      {/* Optimization Recommendations Card list (items animate sequentially inside) */}
      <div
        style={{
          marginTop: "50px",
          opacity: planOpacity,
          transform: `scale(${planScale})`,
          zIndex: 8,
        }}
      >
        <OptimizationPlanCard delay={35} />
      </div>

    </AbsoluteFill>
  );
};
export default ScoreOptimizationScene;
