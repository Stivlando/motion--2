import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import LogoReveal from "../components/LogoReveal";

type SceneProps = {
  duration: number;
};

export const IntroLogoScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Set up 8 particles converging from different directions to the center
  const convergingParticles = [
    { startX: -450, startY: -700, delay: 0 },
    { startX: 450, startY: -700, delay: 3 },
    { startX: -450, startY: 700, delay: 5 },
    { startX: 450, startY: 700, delay: 2 },
    { startX: -650, startY: -250, delay: 8 },
    { startX: 650, startY: -250, delay: 4 },
    { startX: -650, startY: 250, delay: 6 },
    { startX: 650, startY: 250, delay: 10 },
  ];

  // Collision frame is exactly frame 40
  const collisionFrame = 40;

  // 2. Shockwave effect triggers at frame 40
  const shockwaveProgress = interpolate(frame, [collisionFrame, collisionFrame + 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shockwaveScale = interpolate(shockwaveProgress, [0, 1], [0, 5]);
  const shockwaveOpacity = interpolate(shockwaveProgress, [0, 0.15, 0.8, 1], [0, 0.45, 0.25, 0]);

  // 3. Logo Reveal triggers at collision (starts frame 40)
  const logoProgress = spring({
    frame: Math.max(0, frame - collisionFrame),
    fps,
    config: { damping: 11, mass: 0.75, stiffness: 90 },
  });

  // Overall scene fade out at the end of Scene 1 (frames 82 to 90)
  const sceneOpacity = interpolate(frame, [82, 90], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        opacity: sceneOpacity,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#FFFFFF", // White premium background
      }}
    >
      {/* 1. Converging Particles Visuals */}
      {convergingParticles.map((pt, i) => {
        // Particles move from start position to center (0, 0) ending at frame 40
        const progress = interpolate(frame, [pt.delay, collisionFrame], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        const posX = interpolate(progress, [0, 1], [pt.startX, 0]);
        const posY = interpolate(progress, [0, 1], [pt.startY, 0]);
        
        // Hide particles after collision
        const ptOpacity = frame > collisionFrame
          ? 0
          : interpolate(progress, [0, 0.2, 0.9, 1], [0, 0.6, 0.75, 0]);
          
        const ptScale = interpolate(progress, [0, 1], [1.3, 0.55]);

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              width: 28,
              height: 28,
              borderRadius: "50%",
              backgroundColor: "#005BAA",
              transform: `translate(${posX}px, ${posY}px) scale(${ptScale})`,
              opacity: ptOpacity,
              filter: "blur(1.5px)",
              pointerEvents: "none",
              zIndex: 5,
            }}
          />
        );
      })}

      {/* 2. Collision Shockwave Ring (triggers at frame 40) */}
      {frame >= collisionFrame && (
        <div
          style={{
            position: "absolute",
            width: 140,
            height: 140,
            borderRadius: "50%",
            border: "3px solid #005BAA",
            transform: `scale(${shockwaveScale})`,
            opacity: shockwaveOpacity,
            pointerEvents: "none",
            boxShadow: "0 0 25px rgba(0, 91, 170, 0.3)",
            zIndex: 6,
          }}
        />
      )}

      {/* 3. Central Logo Card (spring expand from collisionFrame 40) */}
      <div
        style={{
          transform: "translateY(-20px)",
          zIndex: 10,
        }}
      >
        {frame >= collisionFrame && <LogoReveal progress={logoProgress} />}
      </div>
    </AbsoluteFill>
  );
};
export default IntroLogoScene;
