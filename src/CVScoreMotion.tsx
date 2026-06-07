import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import LightBackground from "./components/LightBackground";
import IntroLogoScene from "./scenes/IntroLogoScene";
import HookScene from "./scenes/HookScene";
import ProblemScene from "./scenes/ProblemScene";
import ScoreOptimizationScene from "./scenes/ScoreOptimizationScene";
import FeaturesScene from "./scenes/FeaturesScene";
import AngolaContextScene from "./scenes/AngolaContextScene";
import FinalCTAScene from "./scenes/FinalCTAScene";
import { TIMING } from "./constants/timing";

export const CVScoreMotion: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#F6F9FC" }}>
      {/* 1. Global continuous background with floating blocks and particles */}
      <LightBackground />

      {/* 2. Scene 1 - Intro Logo (90 frames) */}
      <Sequence
        from={TIMING.scenes.intro.from}
        durationInFrames={TIMING.scenes.intro.duration}
      >
        <IntroLogoScene duration={TIMING.scenes.intro.duration} />
      </Sequence>

      {/* 3. Scene 2 - Hook (150 frames) */}
      <Sequence
        from={TIMING.scenes.hook.from}
        durationInFrames={TIMING.scenes.hook.duration}
      >
        <HookScene duration={TIMING.scenes.hook.duration} />
      </Sequence>

      {/* 4. Scene 3 - Problem (165 frames) */}
      <Sequence
        from={TIMING.scenes.problem.from}
        durationInFrames={TIMING.scenes.problem.duration}
      >
        <ProblemScene duration={TIMING.scenes.problem.duration} />
      </Sequence>

      {/* 5. Scene 4 - Score & Optimization (270 frames) */}
      <Sequence
        from={TIMING.scenes.optimization.from}
        durationInFrames={TIMING.scenes.optimization.duration}
      >
        <ScoreOptimizationScene duration={TIMING.scenes.optimization.duration} />
      </Sequence>

      {/* 6. Scene 5 - Features (210 frames) */}
      <Sequence
        from={TIMING.scenes.features.from}
        durationInFrames={TIMING.scenes.features.duration}
      >
        <FeaturesScene duration={TIMING.scenes.features.duration} />
      </Sequence>

      {/* 7. Scene 6 - Angola Local Context (150 frames) */}
      <Sequence
        from={TIMING.scenes.angola.from}
        durationInFrames={TIMING.scenes.angola.duration}
      >
        <AngolaContextScene duration={TIMING.scenes.angola.duration} />
      </Sequence>

      {/* 8. Scene 7 - Final CTA (165 frames) */}
      <Sequence
        from={TIMING.scenes.cta.from}
        durationInFrames={TIMING.scenes.cta.duration}
      >
        <FinalCTAScene duration={TIMING.scenes.cta.duration} />
      </Sequence>
    </AbsoluteFill>
  );
};
export default CVScoreMotion;
