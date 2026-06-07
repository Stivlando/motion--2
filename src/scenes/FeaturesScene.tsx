import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import TextBlock from "../components/TextBlock";
import FeatureCard from "../components/FeatureCard";

type SceneProps = {
  duration: number;
};

export const FeaturesScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();

  const features = [
    "CV Profissional",
    "Score de IA",
    "ATS Ready",
    "Carta de Apresentação",
    "LinkedIn Otimizado",
    "Candidatura Forte",
  ];

  // Overall scene fade out (frames 200 to 210)
  const sceneOpacity = interpolate(frame, [200, 210], [1, 0], {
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
      {/* Title */}
      <TextBlock
        title="Tudo o que precisas para uma candidatura mais forte."
        delay={10}
      />

      {/* Grid container: 2 columns, 3 rows */}
      <div
        style={{
          marginTop: "120px",
          display: "grid",
          gridTemplateColumns: "repeat(2, 480px)",
          gap: "40px 40px",
          justifyContent: "center",
          alignContent: "center",
          width: "100%",
          padding: "0 40px",
          boxSizing: "border-box",
          zIndex: 8,
        }}
      >
        {features.map((feature, index) => (
          <FeatureCard
            key={index}
            title={feature}
            index={index}
            delay={25}
          />
        ))}
      </div>

    </AbsoluteFill>
  );
};
export default FeaturesScene;
