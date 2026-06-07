import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import ScoreRing from "../components/ScoreRing";
import CTAButton from "../components/CTAButton";

type SceneProps = {
  duration: number;
};

export const HookScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Split title into words for one-by-one entry
  const titleText = "O teu CV vale quanto?";
  const words = titleText.split(" ");

  // 2. Subtitle animation (starts at frame 35, after title words begin appearing)
  const subProgress = spring({
    frame: Math.max(0, frame - 35),
    fps,
    config: { damping: 15 },
  });
  const subOpacity = subProgress;
  const subY = interpolate(subProgress, [0, 1], [20, 0]);

  // 3. ScoreRing entrance (pops in at frame 65)
  const scoreRingProgress = spring({
    frame: Math.max(0, frame - 65),
    fps,
    config: { damping: 12, mass: 0.8 },
  });
  const scoreScale = interpolate(scoreRingProgress, [0, 1], [0, 1]);
  const scoreOpacity = scoreRingProgress;

  // 4. Buttons entrance (fade and slide up starting at frame 50)
  const buttonsProgress = spring({
    frame: Math.max(0, frame - 50),
    fps,
    config: { damping: 14 },
  });
  const buttonsOpacity = buttonsProgress;
  const buttonsY = interpolate(buttonsProgress, [0, 1], [30, 0]);

  // Scene transition out: fade out from frame 142 to 150
  const sceneOpacity = interpolate(frame, [142, 150], [1, 0], {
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
        backgroundColor: "#F6F9FC",
      }}
    >
      {/* 1. Centered Word-by-Word Title Reveal */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          width: "100%",
          padding: "0 60px",
          zIndex: 5,
          marginBottom: 16,
        }}
      >
        {words.map((word, i) => {
          // Staggered delay for each word: word index * 4 frames
          const wordProgress = spring({
            frame: Math.max(0, frame - 10 - i * 5),
            fps,
            config: { damping: 13, stiffness: 100 },
          });
          const translateY = interpolate(wordProgress, [0, 1], [40, 0]);
          const opacity = wordProgress;

          return (
            <span
              key={i}
              style={{
                fontSize: 84, // Larger premium font size
                fontWeight: 850,
                color: "#0F172A", // Dark Navy Blue / Azul Marinho
                letterSpacing: "-3.5px",
                display: "inline-block",
                marginRight: "20px",
                opacity,
                transform: `translateY(${translateY}px)`,
                lineHeight: 1.15,
              }}
            >
              {word}
            </span>
          );
        })}
      </div>

      {/* 2. Subtext (centered, premium styling) */}
      <p
        style={{
          fontSize: 26,
          fontWeight: 400,
          color: "#64748B",
          lineHeight: 1.55,
          textAlign: "center",
          maxWidth: 860,
          opacity: subOpacity,
          transform: `translateY(${subY}px)`,
          padding: "0 80px",
          zIndex: 5,
          letterSpacing: "-0.5px",
        }}
      >
        A IA da CVScore analisa o teu currículo em segundos e cria um plano claro para melhorar.
      </p>

      {/* 3. Middle Area: ScoreRing (triggers at frame 65, counts from 0 to 65) */}
      <div
        style={{
          marginTop: "120px",
          marginBottom: "120px",
          opacity: scoreOpacity,
          transform: `scale(${scoreScale})`,
          zIndex: 8,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "320px",
        }}
      >
        {frame >= 65 && (
          <ScoreRing
            startScore={0}
            endScore={65}
            duration={50}
            delay={65}
            size={300}
          />
        )}
      </div>

      {/* 4. Bottom Area: Dual Action Buttons (enters side-by-side at frame 50) */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: 24,
          justifyContent: "center",
          width: "100%",
          opacity: buttonsOpacity,
          transform: `translateY(${buttonsY}px)`,
          zIndex: 10,
        }}
      >
        <CTAButton
          text="Avaliar CV"
          variant="primary"
          delay={50}
          pulse={true}
          style={{
            backgroundColor: "#0F172A", // Dark Navy Blue / Azul Marinho
            color: "#FFFFFF",
            boxShadow: "0 12px 30px rgba(15, 23, 42, 0.25), 0 2px 4px rgba(15, 23, 42, 0.15)",
          }}
        />
        <CTAButton
          text="Ver como funciona"
          variant="secondary"
          delay={50}
          style={{
            backgroundColor: "#FFFFFF",
            color: "#0F172A",
            border: "2px solid #E2E8F0",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
export default HookScene;
