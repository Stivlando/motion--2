import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import LogoReveal from "../components/LogoReveal";
import CTAButton from "../components/CTAButton";

type SceneProps = {
  duration: number;
};

export const FinalCTAScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance of Logo (frame 15)
  const logoProgress = spring({
    frame: Math.max(0, frame - 15),
    fps,
    config: { damping: 14 },
  });
  const logoOpacity = logoProgress;
  const logoScale = interpolate(logoProgress, [0, 1], [0.85, 1]);

  // "DSANGOLA · ANGOLA" label (frame 25)
  const regionProgress = spring({
    frame: Math.max(0, frame - 25),
    fps,
    config: { damping: 15 },
  });
  const regionOpacity = regionProgress;
  const regionY = interpolate(regionProgress, [0, 1], [15, 0]);

  // Eyebrow "PRONTO PARA O PRÓXIMO NÍVEL?" (frame 35)
  const eyebrowProgress = spring({
    frame: Math.max(0, frame - 35),
    fps,
    config: { damping: 15 },
  });
  const eyebrowOpacity = eyebrowProgress;
  const eyebrowY = interpolate(eyebrowProgress, [0, 1], [20, 0]);

  // Title: "A tua carreira merece isso." (frame 45)
  const titleProgress = spring({
    frame: Math.max(0, frame - 45),
    fps,
    config: { damping: 14, mass: 0.9 },
  });
  const titleOpacity = titleProgress;
  const titleY = interpolate(titleProgress, [0, 1], [30, 0]);

  // Subtitle: "Junta-te aos milhares de angolanos..." (frame 55)
  const subtitleProgress = spring({
    frame: Math.max(0, frame - 55),
    fps,
    config: { damping: 15 },
  });
  const subtitleOpacity = subtitleProgress;
  const subtitleY = interpolate(subtitleProgress, [0, 1], [20, 0]);

  // Buttons entrance (frame 70)
  const buttonsProgress = spring({
    frame: Math.max(0, frame - 70),
    fps,
    config: { damping: 12, mass: 1 },
  });
  const buttonsOpacity = buttonsProgress;
  const buttonsY = interpolate(buttonsProgress, [0, 1], [40, 0]);

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        paddingTop: "140px",
        boxSizing: "border-box",
      }}
    >
      {/* 1. Header Area: Brand Logo (small) */}
      <div
        style={{
          opacity: logoOpacity,
          transform: `scale(${logoScale})`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
          zIndex: 10,
        }}
      >
        <LogoReveal progress={1} size="small" />
      </div>

      {/* Region label below logo */}
      <div
        style={{
          marginTop: 10,
          opacity: regionOpacity,
          transform: `translateY(${regionY}px)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 4,
          zIndex: 10,
        }}
      >
        <span style={{ fontSize: 13, fontWeight: 800, color: "#64748B", letterSpacing: "3px" }}>
          DSANGOLA · ANGOLA
        </span>
        <div style={{ width: 30, height: 2.5, backgroundColor: "#005BAA", borderRadius: 1 }} />
      </div>

      {/* 2. Text / Copy Area */}
      <div
        style={{
          marginTop: "120px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          padding: "0 60px",
          width: "100%",
          boxSizing: "border-box",
          zIndex: 8,
        }}
      >
        {/* Eyebrow */}
        <span
          style={{
            fontSize: 16,
            fontWeight: 800,
            color: "#005BAA",
            letterSpacing: "2.5px",
            textTransform: "uppercase",
            opacity: eyebrowOpacity,
            transform: `translateY(${eyebrowY}px)`,
            marginBottom: 20,
          }}
        >
          PRONTO PARA O PRÓXIMO NÍVEL?
        </span>

        {/* Title */}
        <h1
          style={{
            fontSize: 66,
            fontWeight: 850,
            color: "#031019",
            lineHeight: 1.1,
            letterSpacing: "-3px",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            marginBottom: 24,
          }}
        >
          A tua carreira merece isso.
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontSize: 24,
            fontWeight: 400,
            color: "#64748B",
            lineHeight: 1.5,
            letterSpacing: "-0.5px",
            opacity: subtitleOpacity,
            transform: `translateY(${subtitleY}px)`,
            maxWidth: 820,
          }}
        >
          Junta-te aos milhares de angolanos que já usam o CVScore para acelerar as suas carreiras.
        </p>
      </div>

      {/* 3. Buttons Area (Side by side) */}
      <div
        style={{
          marginTop: "160px",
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
          text="cvscore.dsangola.co"
          variant="primary"
          delay={70}
          pulse={true}
        />
        <CTAButton
          text="BAIXAR APK ANDROID"
          variant="secondary"
          delay={70}
        />
      </div>

    </AbsoluteFill>
  );
};
export default FinalCTAScene;
