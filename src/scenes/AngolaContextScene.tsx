import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import TextBlock from "../components/TextBlock";
import AngolaContextPanel from "../components/AngolaContextPanel";

type SceneProps = {
  duration: number;
};

export const AngolaContextScene: React.FC<SceneProps> = () => {
  const frame = useCurrentFrame();

  // Overall scene fade out (frames 140 to 150)
  const sceneOpacity = interpolate(frame, [140, 150], [1, 0], {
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
      {/* Localized Headline Typography */}
      <TextBlock
        title="Pensado para candidatos em Angola."
        subtitle="Candidaturas mais claras, profissionais e competitivas."
        delay={10}
        gap={16}
      />

      {/* Interactive connection panel displaying local region map outline and tags */}
      <div
        style={{
          marginTop: "60px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          zIndex: 8,
        }}
      >
        <AngolaContextPanel delay={25} />
      </div>

    </AbsoluteFill>
  );
};
export default AngolaContextScene;
